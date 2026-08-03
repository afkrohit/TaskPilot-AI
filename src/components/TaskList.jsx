import React from 'react';
import { CheckCircle2, Trash2, Inbox, Sparkles } from 'lucide-react';
import { TaskItem } from './TaskItem';

/**
 * TaskList component handles task rendering, empty states, and batch action toolbar.
 */
export const TaskList = ({
  tasks,
  totalTasksCount,
  onToggleCompleted,
  onUpdateTask,
  onDeleteTask,
  onDuplicateTask,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
  onMarkAllCompleted,
  onConfirmClearCompleted
}) => {
  const completedCount = tasks.filter(t => t.completed).length;

  if (tasks.length === 0) {
    return (
      <div
        className="glass-card animate-fade-in"
        style={{
          padding: '3.5rem 1.5rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem'
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-input)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)'
          }}
        >
          <Inbox size={32} />
        </div>

        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
            {totalTasksCount === 0 ? 'No tasks yet!' : 'No matching tasks found'}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '360px', margin: '0 auto' }}>
            {totalTasksCount === 0
              ? 'Add your first task above to start organizing your workflow and boosting productivity.'
              : 'Try adjusting your search keywords, category filters, or status tabs to find what you are looking for.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Batch Action Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.35rem 0.5rem'
        }}
      >
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </span>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            onClick={onMarkAllCompleted}
            className="btn btn-secondary"
            style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
            title="Mark all current tasks as completed"
          >
            <CheckCircle2 size={14} style={{ color: 'var(--color-success)' }} />
            <span className="hide-mobile">Mark All Done</span>
          </button>

          {completedCount > 0 && (
            <button
              onClick={onConfirmClearCompleted}
              className="btn btn-danger"
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
              title="Clear all completed tasks"
            >
              <Trash2 size={14} />
              <span>Clear Done ({completedCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Task List Grid/Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleCompleted={onToggleCompleted}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onDuplicateTask={onDuplicateTask}
            onAddSubtask={onAddSubtask}
            onToggleSubtask={onToggleSubtask}
            onDeleteSubtask={onDeleteSubtask}
          />
        ))}
      </div>
    </div>
  );
};
