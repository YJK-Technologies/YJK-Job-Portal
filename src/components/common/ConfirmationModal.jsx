import React from 'react';

export const ConfirmationModal = ({
  show,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed with this action?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmVariant = 'primary', // 'primary' | 'danger' | 'success' | 'warning'
  onConfirm,
  onCancel,
  children
}) => {
  if (!show) return null;

  return (
    <>
      <div
        className="modal show d-block"
        tabIndex="-1"
        role="dialog"
        style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)', zIndex: 1060 }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content border-0 shadow-lg" style={{ borderRadius: 'var(--yjk-radius-lg)' }}>
            <div className="modal-header border-bottom pb-3">
              <h5 className="modal-title fw-bold text-dark fs-6 d-flex align-items-center gap-2">
                {confirmVariant === 'danger' && <i className="bi bi-exclamation-triangle-fill text-danger"></i>}
                {title}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onCancel}
              ></button>
            </div>
            <div className="modal-body py-4">
              <p className="text-secondary mb-3" style={{ fontSize: '0.925rem' }}>
                {message}
              </p>
              {children}
            </div>
            <div className="modal-footer border-top pt-3 bg-light rounded-bottom">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm px-3"
                onClick={onCancel}
              >
                {cancelText}
              </button>
              <button
                type="button"
                className={`btn btn-${confirmVariant} btn-sm px-3 fw-semibold`}
                onClick={onConfirm}
              >
                {confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ zIndex: 1055, opacity: 0.5 }}></div>
    </>
  );
};
