import React from 'react';

export const StatusBadge = ({ status = 'Active', className = '' }) => {
  const normalized = (status || '').toLowerCase().trim();

  let badgeClass = 'yjk-badge-active';
  let icon = 'bi-check-circle-fill';

  if (normalized.includes('pending') || normalized === 'draft') {
    badgeClass = 'yjk-badge-pending';
    icon = 'bi-hourglass-split';
  } else if (normalized.includes('interview')) {
    badgeClass = 'yjk-badge-interview';
    icon = 'bi-calendar-event-fill';
  } else if (normalized.includes('shortlist')) {
    badgeClass = 'yjk-badge-shortlisted';
    icon = 'bi-star-fill';
  } else if (normalized.includes('offer')) {
    badgeClass = 'yjk-badge-offered';
    icon = 'bi-award-fill';
  } else if (normalized.includes('reject')) {
    badgeClass = 'yjk-badge-rejected';
    icon = 'bi-x-circle-fill';
  } else if (normalized.includes('close') || normalized.includes('withdraw') || normalized.includes('pause')) {
    badgeClass = 'yjk-badge-closed';
    icon = 'bi-dash-circle-fill';
  } else if (normalized === 'under review') {
    badgeClass = 'yjk-badge-pending';
    icon = 'bi-eye-fill';
  }

  return (
    <span className={`yjk-badge ${badgeClass} ${className}`}>
      <i className={`bi ${icon}`}></i>
      <span>{status}</span>
    </span>
  );
};
