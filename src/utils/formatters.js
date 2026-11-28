export const formatSalary = (amount) => {
  if (!amount && amount !== 0) return 'Not disclosed';
  if (amount >= 100000) {
    const lpa = (amount / 100000).toFixed(1).replace('.0', '');
    return `₹${lpa} LPA`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatSalaryRange = (min, max, customDisplay) => {
  if (customDisplay) return customDisplay;
  if (!min && !max) return 'Competitive / Not Disclosed';
  if (min && !max) return `From ${formatSalary(min)}`;
  if (!min && max) return `Up to ${formatSalary(max)}`;
  const minLpa = (min / 100000).toFixed(1).replace('.0', '');
  const maxLpa = (max / 100000).toFixed(1).replace('.0', '');
  return `₹${minLpa} - ₹${maxLpa} LPA`;
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } catch {
    return dateString;
  }
};

export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays <= 0) return 'Today';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  } catch {
    return dateString;
  }
};

export const formatExperience = (min, max) => {
  if (min === 0 && (max === 0 || max === 1)) return 'Fresher (0-1 yrs)';
  if (min !== undefined && max !== undefined) return `${min} - ${max} yrs`;
  if (min !== undefined) return `${min}+ yrs`;
  return 'Any Experience';
};
