import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/**
 * Toast component renders floating notification banners at the top right of the viewport.
 */
export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const { message, type = 'info' } = toast;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={18} style={{ color: 'var(--color-success)' }} />;
      case 'danger':
        return <AlertCircle size={18} style={{ color: 'var(--color-danger)' }} />;
      case 'info':
      default:
        return <Info size={18} style={{ color: 'var(--accent-primary)' }} />;
    }
  };

  return (
    <div
      className="animate-pop-in"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.85rem 1.25rem',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-surface-elevated)',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border-color)',
        maxWidth: '380px'
      }}
    >
      {getIcon()}
      <span style={{ fontSize: '0.9rem', fontWeight: 500, flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          padding: '0.2rem',
          display: 'flex',
          alignItems: 'center'
        }}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};
