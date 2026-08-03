import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';

/**
 * SubtaskList component renders subtask steps with progress status, check toggles,
 * inline subtask addition, and deletion.
 */
export const SubtaskList = ({ taskId, subtasks = [], onToggleSubtask, onAddSubtask, onDeleteSubtask }) => {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    onAddSubtask(taskId, newSubtaskTitle);
    setNewSubtaskTitle('');
  };

  const completedCount = subtasks.filter(s => s.completed).length;
  const progressRatio = subtasks.length > 0 ? (completedCount / subtasks.length) * 100 : 0;

  return (
    <div
      style={{
        marginTop: '0.75rem',
        paddingTop: '0.75rem',
        borderTop: '1px dashed var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}
    >
      {/* Subtask Header Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
          Subtasks ({completedCount}/{subtasks.length})
        </span>
        <span style={{ color: 'var(--text-muted)' }}>{Math.round(progressRatio)}%</span>
      </div>

      {/* Mini Progress Bar */}
      {subtasks.length > 0 && (
        <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-input)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progressRatio}%`,
              backgroundColor: 'var(--accent-primary)',
              transition: 'width 0.3s ease'
            }}
          />
        </div>
      )}

      {/* Subtask Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {subtasks.map(sub => (
          <div
            key={sub.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.35rem 0.6rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-input)',
              fontSize: '0.85rem'
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', flex: 1, userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={sub.completed}
                onChange={() => onToggleSubtask(taskId, sub.id)}
                style={{ accentColor: 'var(--accent-primary)', cursor: 'pointer' }}
              />
              <span
                style={{
                  textDecoration: sub.completed ? 'line-through' : 'none',
                  color: sub.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                }}
              >
                {sub.title}
              </span>
            </label>

            <button
              onClick={() => onDeleteSubtask(taskId, sub.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '0.15rem'
              }}
              title="Delete subtask"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Subtask Input */}
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
        <input
          type="text"
          value={newSubtaskTitle}
          onChange={(e) => setNewSubtaskTitle(e.target.value)}
          placeholder="Add a step..."
          className="input-field"
          style={{ padding: '0.35rem 0.65rem', fontSize: '0.82rem' }}
        />
        <button type="submit" className="btn btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}>
          <Plus size={14} />
        </button>
      </form>
    </div>
  );
};
