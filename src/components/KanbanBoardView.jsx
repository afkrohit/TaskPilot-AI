import React from 'react';
import { motion } from 'framer-motion';
import { Plus, CheckCircle2, Clock, Pin, Star, MoreVertical, ChevronRight, ChevronLeft, Trash2, Edit3 } from 'lucide-react';
import { TASK_STATUSES, PRIORITIES } from '../utils/constants';

export const KanbanBoardView = ({
  tasks,
  onSetStatus,
  onOpenEditTask,
  onDeleteTask,
  onTogglePin,
  onToggleFavorite,
  onOpenNewTask
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Board Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Kanban Workflow Board</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Visualize progress across stages with real-time column sorting
          </p>
        </div>

        <button onClick={onOpenNewTask} className="btn btn-primary">
          <Plus size={16} />
          <span>Add Task</span>
        </button>
      </div>

      {/* Kanban Columns Matrix */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.25rem', alignItems: 'start' }}>
        {TASK_STATUSES.map(column => {
          const colTasks = tasks.filter(t => t.status === column.id);

          return (
            <div
              key={column.id}
              className="glass-card"
              style={{
                padding: '1.25rem 1rem',
                minHeight: '520px',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                backgroundColor: 'var(--bg-glass)',
                borderColor: 'var(--border-color)'
              }}
            >
              {/* Column Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '2px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: 'full', backgroundColor: column.color }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{column.label}</h3>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.1rem 0.5rem', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-input)', color: 'var(--text-secondary)' }}>
                    {colTasks.length}
                  </span>
                </div>

                <button
                  onClick={onOpenNewTask}
                  className="btn btn-icon"
                  style={{ padding: '0.35rem' }}
                  title="Add task to column"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Column Cards Stream */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1 }}>
                {colTasks.length > 0 ? (
                  colTasks.map(task => {
                    const priorityObj = PRIORITIES.find(p => p.id === task.priority);
                    const subtaskCount = task.subtasks?.length || 0;
                    const subtaskDone = task.subtasks?.filter(s => s.completed).length || 0;

                    return (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileHover={{ y: -3 }}
                        className="glass-card"
                        style={{
                          padding: '1rem',
                          backgroundColor: 'var(--bg-surface)',
                          borderLeft: `4px solid ${priorityObj?.color || 'var(--accent-primary)'}`
                        }}
                      >
                        {/* Task Title & Pins */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <h4
                            onClick={() => onOpenEditTask(task)}
                            style={{
                              fontSize: '0.95rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              textDecoration: task.completed ? 'line-through' : 'none',
                              color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                            }}
                          >
                            {task.title}
                          </h4>

                          <div style={{ display: 'flex', gap: '0.2rem' }}>
                            <button onClick={() => onTogglePin(task.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.pinned ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                              <Pin size={13} />
                            </button>
                            <button onClick={() => onToggleFavorite(task.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.favorite ? '#f59e0b' : 'var(--text-muted)' }}>
                              <Star size={13} fill={task.favorite ? '#f59e0b' : 'none'} />
                            </button>
                          </div>
                        </div>

                        {/* Description Preview */}
                        {task.description && (
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.65rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {task.description}
                          </p>
                        )}

                        {/* Subtasks Progress */}
                        {subtaskCount > 0 && (
                          <div style={{ marginBottom: '0.65rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                              <span>Subtasks</span>
                              <span>{subtaskDone}/{subtaskCount}</span>
                            </div>
                            <div style={{ height: '4px', width: '100%', backgroundColor: 'var(--bg-hover)', borderRadius: '2px', overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${Math.round((subtaskDone / subtaskCount) * 100)}%`, backgroundColor: 'var(--accent-primary)' }} />
                            </div>
                          </div>
                        )}

                        {/* Card Footer Info & Controls */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem' }}>
                          <span className={`badge ${priorityObj?.badgeClass}`}>
                            {priorityObj?.label}
                          </span>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            {column.id !== 'todo' && (
                              <button
                                onClick={() => {
                                  const prevMap = { in_progress: 'todo', review: 'in_progress', completed: 'review' };
                                  onSetStatus(task.id, prevMap[column.id]);
                                }}
                                className="btn btn-icon"
                                style={{ padding: '0.25rem' }}
                                title="Move left"
                              >
                                <ChevronLeft size={14} />
                              </button>
                            )}

                            {column.id !== 'completed' && (
                              <button
                                onClick={() => {
                                  const nextMap = { todo: 'in_progress', in_progress: 'review', review: 'completed' };
                                  onSetStatus(task.id, nextMap[column.id]);
                                }}
                                className="btn btn-icon"
                                style={{ padding: '0.25rem' }}
                                title="Move right"
                              >
                                <ChevronRight size={14} />
                              </button>
                            )}

                            <button
                              onClick={() => onDeleteTask(task.id)}
                              className="btn btn-icon"
                              style={{ padding: '0.25rem', color: '#ef4444' }}
                              title="Delete task"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                      </motion.div>
                    );
                  })
                ) : (
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    No tasks in {column.label}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
