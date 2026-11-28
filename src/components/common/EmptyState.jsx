import React from 'react';

export const EmptyState = ({
  icon = 'bi-inbox',
  title = 'No records found',
  message = 'There are no items matching your current filters or criteria.',
  actionText = '',
  onAction = null,
  secondaryActionText = '',
  onSecondaryAction = null
}) => {
  return (
    <div className="text-center py-5 px-3 my-3 bg-white rounded-3 border">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{ width: '64px', height: '64px', backgroundColor: 'var(--yjk-primary-light)', color: 'var(--yjk-primary)' }}
      >
        <i className={`bi ${icon}`} style={{ fontSize: '1.8rem' }}></i>
      </div>
      <h5 className="fw-bold text-dark mb-2">{title}</h5>
      <p className="text-muted mx-auto mb-4" style={{ maxWidth: '440px', fontSize: '0.925rem' }}>
        {message}
      </p>
      <div className="d-flex justify-content-center gap-2 flex-wrap">
        {actionText && onAction && (
          <button className="btn btn-yjk-primary btn-sm px-3" onClick={onAction}>
            {actionText}
          </button>
        )}
        {secondaryActionText && onSecondaryAction && (
          <button className="btn btn-yjk-outline-secondary btn-sm px-3" onClick={onSecondaryAction}>
            {secondaryActionText}
          </button>
        )}
      </div>
    </div>
  );
};
