import React from 'react';

export const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="text-center py-5 my-3">
      <div
        className="spinner-border text-primary mb-3"
        role="status"
        style={{ width: '2.5rem', height: '2.5rem', color: 'var(--yjk-primary)' }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted small mb-0">{message}</p>
    </div>
  );
};
