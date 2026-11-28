const { sql, poolPromise } = require('../db');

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

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email/Username and password are required.' });
  }

  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('identifier', sql.VarChar, email.trim())
      .input('password', sql.VarChar, password)
      .query(`
        SELECT TOP 1
          user_code,
          user_name,
          first_name,
          last_name,
          user_status,
          log_in_out,
          user_type,
          email_id,
          dob,
          gender,
          company_code,
          role_id,
          user_images,
          super_admin
        FROM tbl_user_info_hdr
        WHERE (email_id = @identifier OR user_name = @identifier OR user_code = @identifier)
          AND user_password = @password
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const dbUser = result.recordset[0];
    const status = String(dbUser.user_status || '').toLowerCase();
    if (status === 'inactive' || status === 'i' || status === '0') {
      return res.status(403).json({ message: 'User account is inactive.' });
    }

    await pool
      .request()
      .input('user_code', sql.VarChar, dbUser.user_code)
      .query(`UPDATE tbl_user_info_hdr SET log_in_out = 'I' WHERE user_code = @user_code`);

    const fullName =
      `${dbUser.first_name || ''} ${dbUser.last_name || ''}`.trim() || dbUser.user_name;

    const user = {
      id: dbUser.user_code,
      user_code: dbUser.user_code,
      user_name: dbUser.user_name,
      name: fullName,
      fullName: fullName,
      first_name: dbUser.first_name,
      last_name: dbUser.last_name,
      email: dbUser.email_id,
      role: mapPortalRole(dbUser),
      user_type: dbUser.user_type,
      role_id: dbUser.role_id,
      company_code: dbUser.company_code,
      super_admin: dbUser.super_admin,
      avatar: dbUser.user_images || null,
    };

    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error during login.' });
  }
};

exports.logout = async (req, res) => {
  const { user_code } = req.body;
  try {
    if (user_code) {
      const pool = await poolPromise;
      await pool
        .request()
        .input('user_code', sql.VarChar, user_code)
        .query(`UPDATE tbl_user_info_hdr SET log_in_out = 'O' WHERE user_code = @user_code`);
    }
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Logout error:', err);
    return res.status(500).json({ message: 'Server error during logout.' });
  }
};