import React from 'react';
import { LayoutDashboard, ListTodo, Kanban, Calendar, Timer, Settings } from 'lucide-react';

export const MobileNav = ({ activeTab, setActiveTab }) => {
  const items = [
    { id: 'dashboard', label: 'Dash', icon: LayoutDashboard },
    { id: 'list', label: 'Tasks', icon: ListTodo },
    { id: 'board', label: 'Board', icon: Kanban },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'focus', label: 'Focus', icon: Timer },
    { id: 'settings', label: 'More', icon: Settings }
  ];

  return (
    <div
      className="glass-card mobile-nav-bar"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0.5rem 0.25rem',
        borderRadius: '16px 16px 0 0',
        borderTop: '1px solid var(--border-color)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.1)'
      }}
    >
      {items.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.2rem',
              background: 'none',
              border: 'none',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
              fontSize: '0.7rem',
              fontWeight: isActive ? 700 : 500,
              cursor: 'pointer',
              padding: '0.35rem 0.5rem'
            }}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
