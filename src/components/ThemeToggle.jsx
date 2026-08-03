import React from 'react';
import { Sun, Moon } from 'lucide-react';

/**
 * ThemeToggle component renders a smooth animated light/dark mode switch.
 */
export const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="btn-icon theme-toggle-btn"
      title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
      aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.6rem',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--bg-input)',
        border: '1px solid var(--border-color)',
        color: isDark ? '#fbbf24' : '#6366f1',
        cursor: 'pointer',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease'
      }}
    >
      {isDark ? (
        <Sun size={20} className="theme-icon sun-icon animate-pop-in" />
      ) : (
        <Moon size={20} className="theme-icon moon-icon animate-pop-in" />
      )}
    </button>
  );
};
