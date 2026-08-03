import React from 'react';
import {
  LayoutDashboard,
  ListTodo,
  Kanban,
  Calendar,
  Table,
  BarChart3,
  CheckCircle2,
  Timer,
  Settings,
  Flame
} from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, streak, stats }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'list', label: 'Task List', icon: ListTodo, badge: stats.pending },
    { id: 'board', label: 'Kanban Board', icon: Kanban },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'table', label: 'Table View', icon: Table },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'habits', label: 'Habit Tracker', icon: CheckCircle2 },
    { id: 'focus', label: 'Focus & Pomodoro', icon: Timer },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <aside
      className="glass-card sidebar-container"
      style={{
        width: '240px',
        padding: '1.25rem 0.85rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: 'calc(100vh - 120px)',
        position: 'sticky',
        top: '1.5rem'
      }}
    >
      <div>
        <div style={{ padding: '0 0.65rem 1rem 0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            Navigation
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem', color: '#f59e0b', fontWeight: 700 }}>
            <Flame size={14} />
            <span>{streak}d Streak</span>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--accent-glow)' : 'transparent',
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
                className="nav-tab-btn"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} style={{ color: isActive ? 'var(--accent-primary)' : 'inherit' }} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.1rem 0.45rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-hover)',
                      color: isActive ? '#ffffff' : 'var(--text-muted)'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Widget */}
      <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Pro Tip ⚡</p>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
          Press <kbd style={{ background: 'var(--bg-surface)', padding: '0.1rem 0.3rem', borderRadius: '3px', border: '1px solid var(--border-color)' }}>Ctrl + K</kbd> to launch the command palette from anywhere.
        </p>
      </div>
    </aside>
  );
};
