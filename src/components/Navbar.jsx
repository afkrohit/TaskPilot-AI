import React, { useState, useEffect } from 'react';
import { CheckSquare, Search, Plus, Sparkles, Trophy, Moon, Sun, Bell, Command } from 'lucide-react';

export const Navbar = ({
  theme,
  onToggleTheme,
  xp,
  level,
  streak,
  onOpenCommandPalette,
  onOpenNewTask,
  onOpenAIModal,
  onOpenBadgesModal
}) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="glass-card" style={{ padding: '0.85rem 1.5rem', marginBottom: '1.25rem', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo & Live Time */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: 'var(--shadow-glow)',
              cursor: 'pointer'
            }}
            onClick={onOpenCommandPalette}
          >
            <CheckSquare size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, letterSpacing: '-0.03em' }}>TaskPilot</h1>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '0.15rem 0.5rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--accent-gradient)',
                  color: '#ffffff',
                  letterSpacing: '0.05em'
                }}
              >
                AI
              </span>
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              {timeStr} • SaaS Productivity Suite
            </span>
          </div>
        </div>

        {/* Global Search Bar / Command Palette Trigger */}
        <div
          onClick={onOpenCommandPalette}
          style={{
            flex: '1',
            maxWidth: '380px',
            minWidth: '220px',
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '0.5rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'border-color var(--transition-fast)'
          }}
          className="search-trigger-bar"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
            <Search size={16} />
            <span>Search or command...</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.72rem', background: 'var(--bg-surface)', padding: '0.15rem 0.45rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontWeight: 600 }}>
            <Command size={12} />
            <span>K</span>
          </div>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          
          {/* AI Assistant Button */}
          <button
            onClick={onOpenAIModal}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--accent-border)', color: 'var(--accent-primary)' }}
            title="Open AI Copilot"
          >
            <Sparkles size={15} />
            <span style={{ fontWeight: 700 }}>AI Copilot</span>
          </button>

          {/* Gamification Level Chip */}
          <button
            onClick={onOpenBadgesModal}
            className="btn btn-secondary"
            style={{ padding: '0.45rem 0.8rem', fontSize: '0.8rem', borderRadius: 'var(--radius-full)' }}
            title="View Achievements & XP"
          >
            <Trophy size={15} style={{ color: '#f59e0b' }} />
            <span style={{ fontWeight: 700 }}>Lvl {level}</span>
            <span style={{ fontSize: '0.75rem', opacity: 0.75 }}>({xp} XP)</span>
          </button>

          {/* New Task Button */}
          <button
            onClick={onOpenNewTask}
            className="btn btn-primary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: 'var(--radius-full)' }}
          >
            <Plus size={16} />
            <span style={{ fontWeight: 700 }}>New Task</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="btn btn-icon"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            style={{ borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}
          >
            {theme === 'dark' ? <Sun size={18} style={{ color: '#f59e0b' }} /> : <Moon size={18} style={{ color: '#6366f1' }} />}
          </button>

          {/* User Profile Avatar */}
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.85rem',
              boxShadow: 'var(--shadow-sm)',
              cursor: 'pointer'
            }}
            title="Rohit (Pro User)"
          >
            R
          </div>

        </div>

      </div>
    </header>
  );
};
