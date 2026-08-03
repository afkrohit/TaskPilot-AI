import React, { useState } from 'react';
import { Plus, Calendar, Tag, AlertCircle, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/constants';

/**
 * TaskInput component providing intuitive task creation with optional expander for
 * detailed configuration (Priority, Category, Due Date, initial subtask draft).
 */
export const TaskInput = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('personal');
  const [dueDate, setDueDate] = useState('');
  const [subtaskInput, setSubtaskInput] = useState('');
  const [subtasksDraft, setSubtasksDraft] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title,
      description,
      priority,
      category,
      dueDate,
      subtasks: subtasksDraft
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('personal');
    setDueDate('');
    setSubtaskInput('');
    setSubtasksDraft([]);
    setIsExpanded(false);
  };

  const handleAddSubtaskDraft = (e) => {
    e.preventDefault();
    if (!subtaskInput.trim()) return;

    setSubtasksDraft(prev => [
      ...prev,
      {
        id: `draft-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        title: subtaskInput.trim(),
        completed: false
      }
    ]);
    setSubtaskInput('');
  };

  const handleRemoveSubtaskDraft = (id) => {
    setSubtasksDraft(prev => prev.filter(s => s.id !== id));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card"
      style={{
        padding: '1.25rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}
    >
      {/* Top Main Input Row */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          placeholder="What needs to be done? (Press Enter to add)..."
          className="input-field"
          style={{ fontSize: '1rem', fontWeight: 500, flex: 1 }}
          required
        />
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn btn-secondary"
          title={isExpanded ? 'Collapse options' : 'More task options'}
          style={{ padding: '0.7rem', display: 'flex', alignItems: 'center' }}
        >
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        <button type="submit" className="btn btn-primary">
          <Plus size={20} />
          <span className="hide-mobile">Add Task</span>
        </button>
      </div>

      {/* Expanded Task Customization Controls */}
      {isExpanded && (
        <div
          className="animate-fade-in"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-color)'
          }}
        >
          {/* Optional Task Description */}
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add detailed description or notes (optional)..."
            className="input-field"
            rows={2}
            style={{ resize: 'vertical' }}
          />

          {/* Selectors Grid: Priority, Category, Due Date */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '0.85rem'
            }}
          >
            {/* Priority Selector */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '0.35rem'
                }}
              >
                <AlertCircle size={14} /> Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="input-field"
                style={{ cursor: 'pointer' }}
              >
                {PRIORITIES.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.label} Priority
                  </option>
                ))}
              </select>
            </div>

            {/* Category Selector */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '0.35rem'
                }}
              >
                <Tag size={14} /> Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field"
                style={{ cursor: 'pointer' }}
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date Selector */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginBottom: '0.35rem'
                }}
              >
                <Calendar size={14} /> Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          {/* Subtasks Quick Draft Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Subtasks Checklist (Optional)
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={subtaskInput}
                onChange={(e) => setSubtaskInput(e.target.value)}
                placeholder="Add subtask step..."
                className="input-field"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.88rem' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtaskDraft(e);
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddSubtaskDraft}
                className="btn btn-secondary"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
              >
                Add Step
              </button>
            </div>

            {/* Render Draft Subtasks */}
            {subtasksDraft.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {subtasksDraft.map(sub => (
                  <span
                    key={sub.id}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--bg-input)',
                      fontSize: '0.8rem',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <Check size={12} style={{ color: 'var(--accent-primary)' }} />
                    {sub.title}
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtaskDraft(sub.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        marginLeft: '0.2rem'
                      }}
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </form>
  );
};
