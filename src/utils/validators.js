export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Please enter a valid email address';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return '';
};

export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required';
  const cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.length < 10) return 'Please enter a valid 10-digit phone number';
  return '';
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateResumeFile = (file) => {
  if (!file) return 'Please select a resume file to upload';
  const validTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  const validExtensions = ['.pdf', '.doc', '.docx'];
  const hasValidExt = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));

  if (!validTypes.includes(file.type) && !hasValidExt) {
    return 'Invalid file type. Only PDF and DOCX files are permitted.';
  }

  const maxSizeBytes = 5 * 1024 * 1024; // 5 MB
  if (file.size > maxSizeBytes) {
    return 'File size exceeds maximum 5MB limit. Please upload a smaller file.';
  }

  return '';
};
