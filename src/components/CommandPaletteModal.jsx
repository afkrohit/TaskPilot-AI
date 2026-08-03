import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Sparkles, Moon, Sun, LayoutDashboard, ListTodo, Kanban, Calendar, Table, BarChart3, Settings, Command } from 'lucide-react';

export const CommandPaletteModal = ({
  isOpen,
  onClose,
  allTasks,
  onSelectTask,
  onOpenNewTask,
  onOpenAIModal,
  onToggleTheme,
  onNavigateTab
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(false); // Trigger open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedTasks = allTasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5);

  const commandActions = [
    { label: 'Create New Task', icon: Plus, action: () => { onClose(); onOpenNewTask(); } },
    { label: 'Open AI Copilot Assistant', icon: Sparkles, action: () => { onClose(); onOpenAIModal(); } },
    { label: 'Toggle Light / Dark Theme', icon: Moon, action: () => { onClose(); onToggleTheme(); } },
    { label: 'Go to Dashboard', icon: LayoutDashboard, action: () => { onClose(); onNavigateTab('dashboard'); } },
    { label: 'Go to Task List', icon: ListTodo, action: () => { onClose(); onNavigateTab('list'); } },
    { label: 'Go to Kanban Board', icon: Kanban, action: () => { onClose(); onNavigateTab('board'); } },
    { label: 'Go to Calendar', icon: Calendar, action: () => { onClose(); onNavigateTab('calendar'); } },
    { label: 'Go to Settings', icon: Settings, action: () => { onClose(); onNavigateTab('settings'); } }
  ].filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '10vh'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card"
          style={{
            width: '90%',
            maxWidth: '600px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg), var(--shadow-glow)',
            borderRadius: 'var(--radius-xl)'
          }}
        >
          {/* Input Header */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)', gap: '0.75rem' }}>
            <Search size={20} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search tasks..."
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '1.05rem',
                fontWeight: 600
              }}
            />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--bg-input)', color: 'var(--text-muted)' }}>
              ESC
            </span>
          </div>

          {/* Results Stream */}
          <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '0.75rem' }}>
            
            {/* Quick Actions */}
            {commandActions.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0.4rem 0.6rem', display: 'block' }}>
                  Commands & Navigation
                </span>
                {commandActions.map((cmd, index) => {
                  const Icon = cmd.icon;
                  return (
                    <div
                      key={index}
                      onClick={cmd.action}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.65rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: '0.9rem'
                      }}
                      className="nav-tab-btn"
                    >
                      <Icon size={18} style={{ color: 'var(--accent-primary)' }} />
                      <span>{cmd.label}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Matched Tasks */}
            {matchedTasks.length > 0 && (
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0.4rem 0.6rem', display: 'block' }}>
                  Tasks ({matchedTasks.length})
                </span>
                {matchedTasks.map(task => (
                  <div
                    key={task.id}
                    onClick={() => { onClose(); onSelectTask(task); }}
                    style={{
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    className="nav-tab-btn"
                  >
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{task.title}</span>
                    <span className="badge" style={{ backgroundColor: 'var(--bg-input)' }}>{task.status}</span>
                  </div>
                ))}
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
