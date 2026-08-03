import React from 'react';
import { Edit3, Trash2, CheckCircle2, Star, Pin, Clock } from 'lucide-react';
import { PRIORITIES, CATEGORIES } from '../utils/constants';
import { formatDueDate } from '../utils/dateUtils';

export const TableView = ({
  tasks,
  onOpenEditTask,
  onDeleteTask,
  onToggleComplete,
  onTogglePin,
  onToggleFavorite
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Task Matrix Table</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Detailed multi-column view for rapid batch scanning and editing
        </p>
      </div>

      <div className="glass-card" style={{ padding: '0.5rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <th style={{ padding: '0.85rem' }}>Status</th>
              <th style={{ padding: '0.85rem' }}>Task Title</th>
              <th style={{ padding: '0.85rem' }}>Category</th>
              <th style={{ padding: '0.85rem' }}>Priority</th>
              <th style={{ padding: '0.85rem' }}>Due Date</th>
              <th style={{ padding: '0.85rem' }}>Est Time</th>
              <th style={{ padding: '0.85rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map(task => {
                const priorityObj = PRIORITIES.find(p => p.id === task.priority);
                const categoryObj = CATEGORIES.find(c => c.id === task.category);

                return (
                  <tr key={task.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '0.85rem' }}>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleComplete(task.id)}
                        style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                      />
                    </td>
                    <td style={{ padding: '0.85rem', fontWeight: 600 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span
                          onClick={() => onOpenEditTask(task)}
                          style={{
                            cursor: 'pointer',
                            textDecoration: task.completed ? 'line-through' : 'none',
                            color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                          }}
                        >
                          {task.title}
                        </span>
                        {task.pinned && <Pin size={13} style={{ color: 'var(--accent-primary)' }} />}
                        {task.favorite && <Star size={13} fill="#f59e0b" style={{ color: '#f59e0b' }} />}
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem' }}>
                      <span className="badge" style={{ backgroundColor: `${categoryObj?.color || '#8b5cf6'}20`, color: categoryObj?.color || 'var(--text-primary)' }}>
                        {categoryObj?.label || task.category}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem' }}>
                      <span className={`badge ${priorityObj?.badgeClass}`}>
                        {priorityObj?.label}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem', color: 'var(--text-secondary)' }}>
                      {formatDueDate(task.dueDate) || 'No date'}
                    </td>
                    <td style={{ padding: '0.85rem', color: 'var(--text-muted)' }}>
                      <Clock size={13} style={{ display: 'inline', marginRight: '4px' }} />
                      {task.estimatedTime || 30}m
                    </td>
                    <td style={{ padding: '0.85rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                        <button onClick={() => onOpenEditTask(task)} className="btn btn-icon" style={{ padding: '0.35rem' }}>
                          <Edit3 size={15} />
                        </button>
                        <button onClick={() => onDeleteTask(task.id)} className="btn btn-icon" style={{ padding: '0.35rem', color: '#ef4444' }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No tasks matching table query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
