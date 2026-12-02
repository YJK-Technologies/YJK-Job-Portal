const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sql, poolPromise } = require('../db');

const DEFAULT_COMPANY = 'YJKT';
const DEFAULT_LOCATION = 'LOC001';

function mapPortalRole(user) {
  if (user.super_admin === 'Y' || user.super_admin === 1 || user.super_admin === true) {
    return 'admin';
  }
  const type = String(user.user_type || user.role_id || '').toLowerCase();
  if (type.includes('admin')) return 'admin';
  if (type.includes('recruiter') || type.includes('hr') || type.includes('employer')) {
    return 'recruiter';
  }
  return 'seeker';
}

function generateToken(user) {
  return jwt.sign(
    {
      user_code: user.user_code,
      email: user.email,
      role: user.role,
      company_code: user.company_code,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

// POST /api/auth/register
exports.register = async (req, res) => {
const {
    fullName,
    email,
    phone,
    password,
    role = 'seeker',
    companyName = '',
    designation = '',
    location = '',
    experience = '',
    headline = '',
    company_code = DEFAULT_COMPANY,
    location_code = DEFAULT_LOCATION,
  } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Full name, email, and password are required.' });
  }

  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  const initials = (firstName[0] || '') + (lastName[0] || firstName[1] || '');
  const roleId = role === 'recruiter' ? 'RECRUITER' : role === 'admin' ? 'ADMIN' : 'SEEKER';

  let transaction;
  try {
    const pool = await poolPromise;
    const passwordHash = await bcrypt.hash(password, 12);

    transaction = new sql.Transaction(pool);
    await transaction.begin();

    // 1. Insert into tbl_user_info_hdr via sp_user_info_hdr
    const hdrReq = new sql.Request(transaction);
    const hdrResult = await hdrReq
      .input('mode', sql.VarChar, 'I')
      .input('user_code', sql.VarChar, '')
      .input('user_name', sql.VarChar, fullName.trim())
      .input('password_hash', sql.VarChar, passwordHash)
      .input('user_status', sql.VarChar, 'active')
      .input('email_id', sql.VarChar, email.trim().toLowerCase())
      .input('role_id', sql.VarChar, roleId)
      .input('company_code', sql.VarChar, company_code)
      .input('location_code', sql.VarChar, location_code)
      .input('created_by', sql.VarChar, 'SELF')
      .input('created_date', sql.VarChar, '')
      .input('modified_by', sql.VarChar, '')
      .input('modified_date', sql.VarChar, '')
      .execute('dbo.sp_user_info_hdr');

    const generatedUserCode = hdrResult.recordset?.[0]?.user_code;
    if (!generatedUserCode) {
      throw new Error('Failed to retrieve generated user_code from sp_user_info_hdr.');
    }

    // 2. Insert into tbl_user_info_additional via sp_user_info_additional
    const addReq = new sql.Request(transaction);
    await addReq
      .input('mode', sql.VarChar, 'I')
      .input('user_code', sql.VarChar, generatedUserCode)
      .input('phone_number', sql.VarChar, phone || '')
      .input('is_email_verified', sql.Bit, 0)
      .input('is_phone_verified', sql.Bit, 0)
      .input('is_locked', sql.Bit, 0)
      .input('failed_login_attempts', sql.Int, 0)
      .input('lockout_until', sql.VarChar, '')
      .input('last_login_date', sql.VarChar, '')
      .input('avatar_initials', sql.VarChar, initials.toUpperCase())
      .input('avatar_bg_color', sql.VarChar, '#2563eb')
      .input('avatar_file_url', sql.VarChar, '')
      .input('first_name', sql.VarChar, firstName)
      .input('last_name', sql.VarChar, lastName)
      .input('log_in_out', sql.VarChar, 'I')
      .input('user_type', sql.VarChar, role)
      .input('dob', sql.VarChar, '')
      .input('gender', sql.VarChar, '')
      .input('user_images', sql.VarBinary(sql.MAX), null)
      .input('super_admin', sql.VarChar, 'N')
      .input('company_name', sql.NVarChar, companyName || '')
      .input('designation', sql.NVarChar, designation || '')
      .input('current_location', sql.NVarChar, location || '')
      .input('experience_level', sql.NVarChar, experience || '')
      .input('professional_headline', sql.NVarChar, headline || '')
      .input('company_code', sql.VarChar, company_code)
      .input('location_code', sql.VarChar, location_code)
      .input('created_by', sql.VarChar, 'SELF')
      .input('created_date', sql.VarChar, '')
      .input('modified_by', sql.VarChar, '')
      .input('modified_date', sql.VarChar, '')
      .execute('dbo.sp_user_info_additional');

    await transaction.commit();

    const user = {
      id: generatedUserCode,
      user_code: generatedUserCode,
      user_name: fullName.trim(),
      name: fullName.trim(),
      fullName: fullName.trim(),
      first_name: firstName,
      last_name: lastName,
      email: email.trim().toLowerCase(),
      phone: phone || '',
      role,
      company_code,
    };

    const token = generateToken(user);
    return res.status(201).json({ success: true, token, user });
  } catch (err) {
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (_) {}
    }
    console.error('Register error:', err);
    return res.status(400).json({ message: err.message || 'Registration failed.' });
  }
};

async function updateLoginAttempt(pool, mode, userCode) {
  return pool
    .request()
    .input('mode', sql.VarChar, mode)
    .input('user_code', sql.VarChar, userCode)
    .input('phone_number', sql.VarChar, '')
    .input('is_email_verified', sql.Bit, 0)
    .input('is_phone_verified', sql.Bit, 0)
    .input('is_locked', sql.Bit, 0)
    .input('failed_login_attempts', sql.Int, 0)
    .input('lockout_until', sql.VarChar, '')
    .input('last_login_date', sql.VarChar, '')
    .input('avatar_initials', sql.VarChar, '')
    .input('avatar_bg_color', sql.VarChar, '')
    .input('avatar_file_url', sql.VarChar, '')
    .input('first_name', sql.VarChar, '')
    .input('last_name', sql.VarChar, '')
    .input('log_in_out', sql.VarChar, '')
    .input('user_type', sql.VarChar, '')
    .input('dob', sql.VarChar, '')
    .input('gender', sql.VarChar, '')
    .input('user_images', sql.VarBinary(sql.MAX), null)
    .input('super_admin', sql.VarChar, '')
    .input('company_name', sql.NVarChar, '')
    .input('designation', sql.NVarChar, '')
    .input('current_location', sql.NVarChar, '')
    .input('experience_level', sql.NVarChar, '')
    .input('professional_headline', sql.NVarChar, '')
    .input('company_code', sql.VarChar, '')
    .input('location_code', sql.VarChar, '')
    .input('created_by', sql.VarChar, '')
    .input('created_date', sql.VarChar, '')
    .input('modified_by', sql.VarChar, '')
    .input('modified_date', sql.VarChar, '')
    .execute('dbo.sp_user_info_additional');
}

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email/User ID and password are required.' });
  }

  try {
    const pool = await poolPromise;
    const identifier = email.trim();

    const result = await pool
      .request()
      .input('mode', sql.VarChar, 'LUC')
      .input('user_code', sql.VarChar, identifier)
      .input('user_name', sql.VarChar, '')
      .input('password_hash', sql.VarChar, '')
      .input('user_status', sql.VarChar, '')
      .input('email_id', sql.VarChar, identifier)
      .input('role_id', sql.VarChar, '')
      .input('company_code', sql.VarChar, '')
      .input('location_code', sql.VarChar, '')
      .input('created_by', sql.VarChar, '')
      .input('created_date', sql.VarChar, '')
      .input('modified_by', sql.VarChar, '')
      .input('modified_date', sql.VarChar, '')
      .execute('dbo.sp_user_info_hdr');

    if (!result.recordset || result.recordset.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const dbUser = result.recordset[0];

    const status = String(dbUser.user_status || '').toLowerCase();
    if (status === 'close' || status === 'inactive' || status === 'i' || status === '0') {
      return res.status(403).json({ message: 'User account is closed or inactive. Please contact admin.' });
    }

    // Check BIT is_locked and lockout_until expiry
    const isLocked = dbUser.is_locked === true || dbUser.is_locked === 1;
    if (isLocked && dbUser.lockout_until) {
      const lockoutEnd = new Date(dbUser.lockout_until);
      if (lockoutEnd > new Date()) {
        const minsLeft = Math.ceil((lockoutEnd - new Date()) / 60000);
        return res.status(423).json({
          message: `Account is locked due to multiple failed attempts. Try again in ${minsLeft} minute(s).`,
        });
      }
    } else if (isLocked && !dbUser.lockout_until) {
      return res.status(403).json({
        message: 'Account is locked by administrator. Please contact support.',
      });
    }

    // Verify password with bcrypt
    const isMatch = await bcrypt.compare(password, dbUser.password_hash);
    if (!isMatch) {
      const failRes = await updateLoginAttempt(pool, 'LF', dbUser.user_code);
      const updated = failRes.recordset?.[0];
      const attempts = updated?.failed_login_attempts || 1;
      const nowLocked = updated?.is_locked === true || updated?.is_locked === 1;

      if (nowLocked) {
        return res.status(423).json({
          message: 'Account locked for 15 minutes due to 5 failed login attempts.',
        });
      }

      return res.status(401).json({
        message: `Invalid credentials. ${5 - attempts} attempt(s) remaining before lockout.`,
      });
    }

    // Password matched — reset failed attempts and update last_login_date
    await updateLoginAttempt(pool, 'LS', dbUser.user_code);

    const fullName =
      `${dbUser.first_name || ''} ${dbUser.last_name || ''}`.trim() || dbUser.user_name;

    const user = {
      id: dbUser.user_code,
      user_code: dbUser.user_code,
      user_name: dbUser.user_name,
      name: fullName,
      fullName,
      first_name: dbUser.first_name,
      last_name: dbUser.last_name,
      email: dbUser.email_id,
      phone: dbUser.phone_number || '',
      role: mapPortalRole(dbUser),
      user_type: dbUser.user_type,
      role_id: dbUser.role_id,
      company_code: dbUser.company_code,
      companyName: dbUser.company_name || '',
      designation: dbUser.designation || '',
      location: dbUser.current_location || '',
      experience: dbUser.experience_level || '',
      headline: dbUser.professional_headline || '',
      super_admin: dbUser.super_admin,
      avatar: dbUser.avatar_file_url || null,
    };

    const token = generateToken(user);
    return res.status(200).json({ success: true, token, user });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(401).json({ message: err.message || 'Invalid credentials.' });
  }
};

// POST /api/auth/logout
exports.logout = async (req, res) => {
  return res.status(200).json({ success: true, message: 'Logged out successfully.' });
};