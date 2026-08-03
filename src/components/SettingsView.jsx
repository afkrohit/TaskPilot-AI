import React, { useRef } from 'react';
import { Sun, Moon, Palette, Download, Upload, RefreshCw, Volume2, ShieldCheck, User } from 'lucide-react';
import { ACCENT_THEMES } from '../utils/constants';

export const SettingsView = ({
  theme,
  setTheme,
  accent,
  setAccent,
  exportTasks,
  importTasks,
  onResetData,
  onToast
}) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed)) {
          importTasks(parsed);
        } else {
          onToast('Invalid backup file format', 'danger');
        }
      } catch (err) {
        onToast('Error parsing JSON backup file', 'danger');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExportJSON = () => {
    const jsonStr = exportTasks();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taskpulse_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    if (onToast) onToast('Backup JSON exported successfully!', 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '850px', margin: '0 auto' }}>
      
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Preferences & Settings</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Customize themes, accent colors, shortcuts, and backup data
        </p>
      </div>

      {/* 1. Theme & Appearance Settings */}
      <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Palette size={18} style={{ color: 'var(--accent-primary)' }} />
          Appearance & Themes
        </h3>

        {/* Dark/Light Mode */}
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
            Theme Mode
          </span>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[
              { id: 'dark', label: 'Dark Mode', icon: Moon },
              { id: 'light', label: 'Light Mode', icon: Sun }
            ].map(t => {
              const Icon = t.icon;
              const isActive = theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  style={{
                    padding: '0.65rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: isActive ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    backgroundColor: isActive ? 'var(--accent-glow)' : 'var(--bg-input)',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Icon size={16} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Color Customizer */}
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
            Accent Color Theme
          </span>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {ACCENT_THEMES.map(ac => {
              const isActive = accent === ac.id;
              return (
                <button
                  key={ac.id}
                  onClick={() => setAccent(ac.id)}
                  style={{
                    padding: '0.5rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    border: isActive ? '2px solid var(--text-primary)' : '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-input)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: 600,
                    fontSize: '0.82rem'
                  }}
                >
                  <div style={{ width: '14px', height: '14px', borderRadius: 'full', backgroundColor: ac.color }} />
                  <span>{ac.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* 2. User Profile Card */}
      <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ width: '56px', height: '56px', borderRadius: 'full', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.5rem', fontWeight: 800 }}>
          R
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Rohit</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Senior Product Designer & SaaS Engineer • Pro Plan Active</p>
        </div>
      </div>

      {/* 3. Data Backup & Storage Management */}
      <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={18} style={{ color: '#10b981' }} />
          Data Backup & Local Persistence
        </h3>

        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" style={{ display: 'none' }} />

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <button onClick={handleExportJSON} className="btn btn-secondary">
            <Download size={16} />
            <span>Export Backup JSON</span>
          </button>

          <button onClick={() => fileInputRef.current?.click()} className="btn btn-secondary">
            <Upload size={16} />
            <span>Import Backup JSON</span>
          </button>

          <button onClick={onResetData} className="btn btn-danger" style={{ marginLeft: 'auto' }}>
            <RefreshCw size={16} />
            <span>Reset All Application Data</span>
          </button>
        </div>
      </div>

    </div>
  );
};
