import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { getDaysInMonthGrid, formatDueDate } from '../utils/dateUtils';

export const CalendarView = ({ tasks, onOpenNewTask, onOpenEditTask }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const calendarDays = getDaysInMonthGrid(year, month);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const selectedTasks = tasks.filter(t => t.dueDate === selectedDateStr);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Calendar Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Productivity Calendar</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Schedule and manage deadlines with an interactive date grid
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: 'var(--bg-surface)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <button onClick={prevMonth} className="btn btn-icon" style={{ padding: '0.35rem' }}><ChevronLeft size={16} /></button>
            <span style={{ fontWeight: 800, fontSize: '0.95rem', minWidth: '130px', textAlign: 'center' }}>
              {monthName} {year}
            </span>
            <button onClick={nextMonth} className="btn btn-icon" style={{ padding: '0.35rem' }}><ChevronRight size={16} /></button>
          </div>

          <button onClick={onOpenNewTask} className="btn btn-primary">
            <Plus size={16} />
            <span>Add Event / Task</span>
          </button>
        </div>
      </div>

      {/* Main Grid & Selected Day Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        
        {/* 7x6 Calendar Month Grid */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          {/* Day of Week Labels */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.35rem', textAlign: 'center', fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* Calendar Date Cells */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.35rem' }}>
            {calendarDays.map((cell, idx) => {
              const dayTasks = tasks.filter(t => t.dueDate === cell.dateStr);
              const isSelected = selectedDateStr === cell.dateStr;

              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.04 }}
                  onClick={() => setSelectedDateStr(cell.dateStr)}
                  style={{
                    minHeight: '64px',
                    padding: '0.4rem',
                    borderRadius: 'var(--radius-md)',
                    border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    backgroundColor: isSelected
                      ? 'var(--accent-glow)'
                      : cell.isToday
                      ? 'rgba(245,158,11,0.15)'
                      : cell.isCurrentMonth
                      ? 'var(--bg-surface)'
                      : 'var(--bg-input)',
                    opacity: cell.isCurrentMonth ? 1 : 0.45,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: cell.isToday || isSelected ? 800 : 600 }}>
                      {cell.day}
                    </span>
                    {cell.isToday && (
                      <span style={{ fontSize: '0.6rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase' }}>Today</span>
                    )}
                  </div>

                  {/* Task Indicators */}
                  {dayTasks.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem' }}>
                      {dayTasks.slice(0, 3).map(t => (
                        <div
                          key={t.id}
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: 'full',
                            backgroundColor: t.completed ? '#10b981' : t.priority === 'urgent' ? '#ef4444' : 'var(--accent-primary)'
                          }}
                        />
                      ))}
                      {dayTasks.length > 3 && (
                        <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>+{dayTasks.length - 3}</span>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details Sidebar */}
        <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Selected Date</span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{formatDueDate(selectedDateStr)}</h3>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {selectedTasks.length > 0 ? (
              selectedTasks.map(t => (
                <div
                  key={t.id}
                  onClick={() => onOpenEditTask(t)}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-input)',
                    borderLeft: '4px solid var(--accent-primary)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textDecoration: t.completed ? 'line-through' : 'none' }}>
                      {t.title}
                    </h4>
                    {t.completed && <CheckCircle2 size={16} style={{ color: '#10b981' }} />}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.dueTime || 'All Day'} • {t.category}</span>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', margin: 'auto', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                No tasks scheduled for this day!
              </div>
            )}
          </div>

          <button onClick={onOpenNewTask} className="btn btn-secondary" style={{ width: '100%' }}>
            <Plus size={16} />
            <span>Create Task for {selectedDateStr}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
