import React, { useRef } from 'react';
import { CheckSquare, Download, Upload, Sparkles } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { exportTasksToJSON, validateTaskSchema } from '../utils/storage';

/**
 * Header component featuring application brand logo, title, quick date context,
 * theme toggle, and JSON backup export/import triggers.
 */
export const Header = ({ isDark, onToggleTheme, allTasks, onImportTasks, onToast }) => {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    if (allTasks.length === 0) {
      onToast('No tasks available to export', 'info');
      return;
    }
    const success = exportTasksToJSON(allTasks);
    if (success) {
      onToast('Backup file exported successfully! 📦', 'success');
    } else {
      onToast('Failed to export tasks', 'danger');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (validateTaskSchema(parsed)) {
          onImportTasks(parsed);
        } else {
          onToast('Invalid backup file format', 'danger');
        }
      } catch (err) {
        onToast('Error reading backup file', 'danger');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header
      className="glass-card"
      style={{
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}
    >
      {/* Brand & Greetings */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: 'var(--shadow-glow)'
          }}
        >
          <CheckSquare size={26} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>TaskPilot</h1>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--accent-glow)',
                color: 'var(--accent-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              AI
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {todayFormatted} <Sparkles size={13} style={{ display: 'inline', color: 'var(--color-warning)' }} /> Focus on what matters
          </p>
        </div>
      </div>

      {/* Action Controls & Theme Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          style={{ display: 'none' }}
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn btn-secondary"
          title="Import tasks backup JSON"
          style={{ padding: '0.55rem 0.85rem', fontSize: '0.85rem' }}
        >
          <Upload size={16} />
          <span className="hide-mobile">Import</span>
        </button>

        <button
          onClick={handleExport}
          className="btn btn-secondary"
          title="Export tasks to JSON backup"
          style={{ padding: '0.55rem 0.85rem', fontSize: '0.85rem' }}
        >
          <Download size={16} />
          <span className="hide-mobile">Export</span>
        </button>

        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </header>
  );
};
