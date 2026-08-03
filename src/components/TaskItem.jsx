import React, { useState } from 'react';
import {
  Check,
  Calendar,
  Tag,
  AlertCircle,
  Copy,
  Edit2,
  Trash2,
  ChevronDown,
  ChevronUp,
  X,
  Save,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/constants';
import { formatDueDate, isOverdue, isDueToday } from '../utils/dateUtils';
import { SubtaskList } from './SubtaskList';

/**
 * TaskItem component renders an individual task card with status toggles,
 * priority badges, due date status, category tags, inline edit mode,
 * and expandable subtask checklist.
 */
export const TaskItem = ({
  task,
  onToggleCompleted,
  onUpdateTask,
  onDeleteTask,
  onDuplicateTask,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showSubtasks, setShowSubtasks] = useState(false);

  // Edit state
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editCategory, setEditCategory] = useState(task.category);
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '');

  const priorityObj = PRIORITIES.find(p => p.id === task.priority) || PRIORITIES[1];
  const categoryObj = CATEGORIES.find(c => c.id === task.category) || CATEGORIES[1];

  const dueFormatted = formatDueDate(task.dueDate);
  const overdue = isOverdue(task.dueDate, task.completed);
  const dueToday = isDueToday(task.dueDate);

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    onUpdateTask(task.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      category: editCategory,
      dueDate: editDueDate
    });

    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditPriority(task.priority);
    setEditCategory(task.category);
    setEditDueDate(task.dueDate || '');
    setIsEditing(false);
  };

  const subtasks = task.subtasks || [];
  const completedSubtasksCount = subtasks.filter(s => s.completed).length;

  return (
    <div
      className="glass-card animate-fade-in"
      style={{
        padding: '1.15rem 1.35rem',
        opacity: task.completed ? 0.75 : 1,
        borderLeft: `4px solid ${priorityObj.color}`,
        transition: 'all 0.25s ease'
      }}
    >
      {isEditing ? (
        /* Inline Edit Form Mode */
        <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="input-field"
            style={{ fontSize: '1rem', fontWeight: 600 }}
            required
          />

          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="input-field"
            rows={2}
            placeholder="Task notes/description..."
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.65rem' }}>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="input-field"
              style={{ fontSize: '0.85rem' }}
            >
              {PRIORITIES.map(p => (
                <option key={p.id} value={p.id}>
                  {p.label} Priority
                </option>
              ))}
            </select>

            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="input-field"
              style={{ fontSize: '0.85rem' }}
            >
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="input-field"
              style={{ fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.25rem' }}>
            <button type="button" onClick={handleCancelEdit} className="btn btn-secondary" style={{ padding: '0.45rem 0.85rem' }}>
              <X size={16} /> Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.45rem 0.85rem' }}>
              <Save size={16} /> Save Changes
            </button>
          </div>
        </form>
      ) : (
        /* Normal Display Mode */
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.85rem' }}>
            {/* Custom Checkbox & Title Block */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', flex: 1 }}>
              <button
                onClick={() => onToggleCompleted(task.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  color: task.completed ? 'var(--color-success)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  marginTop: '0.15rem'
                }}
                title={task.completed ? 'Mark incomplete' : 'Mark complete'}
              >
                {task.completed ? (
                  <CheckCircle2 size={24} className="animate-pop-in" />
                ) : (
                  <Circle size={24} style={{ transition: 'color 0.2s ease' }} />
                )}
              </button>

              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    lineHeight: '1.4',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                  }}
                >
                  {task.title}
                </h3>

                {task.description && (
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      marginTop: '0.25rem',
                      lineHeight: '1.45',
                      whiteSpace: 'pre-line'
                    }}
                  >
                    {task.description}
                  </p>
                )}

                {/* Badges Bar: Priority, Category, Due Date, Subtask Count */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.65rem', alignItems: 'center' }}>
                  {/* Priority Badge */}
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '0.15rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: `${priorityObj.color}18`,
                      color: priorityObj.color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <AlertCircle size={11} /> {priorityObj.label}
                  </span>

                  {/* Category Tag */}
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.15rem 0.55rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-input)',
                      color: 'var(--text-secondary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Tag size={12} style={{ color: categoryObj.color }} /> {categoryObj.label}
                  </span>

                  {/* Due Date Status Tag */}
                  {task.dueDate && (
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.15rem 0.55rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: overdue
                          ? 'var(--color-danger-bg)'
                          : dueToday
                          ? 'var(--color-warning-bg)'
                          : 'var(--bg-input)',
                        color: overdue
                          ? 'var(--color-danger)'
                          : dueToday
                          ? 'var(--color-warning)'
                          : 'var(--text-secondary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <Calendar size={12} /> {dueFormatted} {overdue ? '(Overdue)' : ''}
                    </span>
                  )}

                  {/* Subtask Quick Counter Toggle */}
                  {subtasks.length > 0 && (
                    <button
                      onClick={() => setShowSubtasks(!showSubtasks)}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '0.15rem 0.55rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-input)',
                        color: 'var(--accent-primary)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      Checklist {completedSubtasksCount}/{subtasks.length}
                      {showSubtasks ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Action Icons Bar */}
            <div style={{ display: 'flex', gap: '0.2rem', alignItems: 'center' }}>
              <button
                onClick={() => setShowSubtasks(!showSubtasks)}
                className="btn-icon"
                title={showSubtasks ? 'Hide subtasks' : 'Manage subtasks'}
                style={{ padding: '0.4rem' }}
              >
                {showSubtasks ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              <button
                onClick={() => setIsEditing(true)}
                className="btn-icon"
                title="Edit task"
                style={{ padding: '0.4rem' }}
              >
                <Edit2 size={16} />
              </button>

              <button
                onClick={() => onDuplicateTask(task.id)}
                className="btn-icon"
                title="Duplicate task"
                style={{ padding: '0.4rem' }}
              >
                <Copy size={16} />
              </button>

              <button
                onClick={() => onDeleteTask(task.id)}
                className="btn-icon"
                title="Delete task"
                style={{ padding: '0.4rem', color: 'var(--color-danger)' }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {/* Subtasks Component Section */}
          {showSubtasks && (
            <SubtaskList
              taskId={task.id}
              subtasks={subtasks}
              onToggleSubtask={onToggleSubtask}
              onAddSubtask={onAddSubtask}
              onDeleteSubtask={onDeleteSubtask}
            />
          )}
        </div>
      )}
    </div>
  );
};
