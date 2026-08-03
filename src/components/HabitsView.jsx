import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Plus, CheckCircle2, Circle, Trash2, Award } from 'lucide-react';
import { useHabits } from '../hooks/useHabits';

export const HabitsView = ({ onToast, triggerXP }) => {
  const { habits, completedCount, totalCount, toggleHabit, addHabit, deleteHabit } = useHabits(onToast, triggerXP);
  const [newHabitName, setNewHabitName] = useState('');

  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit(newHabitName.trim());
    setNewHabitName('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Daily Habit Tracker</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Build unstoppable consistency with daily streak tracking
          </p>
        </div>

        <div style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', background: 'var(--accent-glow)', color: 'var(--accent-primary)', fontWeight: 800, fontSize: '0.88rem' }}>
          {completedCount} / {totalCount} Completed Today
        </div>
      </div>

      {/* Habit Add Input Form */}
      <form onSubmit={handleCreateHabit} className="glass-card" style={{ padding: '0.85rem', display: 'flex', gap: '0.75rem' }}>
        <input
          type="text"
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          placeholder="Add a new daily habit (e.g. 10min Workout, Read 20 Pages)..."
          className="input-field"
          style={{ flex: 1 }}
        />
        <button type="submit" className="btn btn-primary">
          <Plus size={16} />
          <span>Add Habit</span>
        </button>
      </form>

      {/* Habits Stream */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {habits.map(habit => (
          <motion.div
            key={habit.id}
            whileHover={{ scale: 1.01 }}
            className="glass-card"
            style={{
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: habit.completedToday ? 'rgba(16,185,129,0.08)' : 'var(--bg-surface)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => toggleHabit(habit.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: habit.completedToday ? '#10b981' : 'var(--text-muted)' }}
              >
                {habit.completedToday ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, textDecoration: habit.completedToday ? 'line-through' : 'none', color: habit.completedToday ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                  {habit.name}
                </h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>Category: {habit.category}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#f59e0b', fontWeight: 800, fontSize: '0.95rem' }}>
                <Flame size={18} />
                <span>{habit.streak}d Streak</span>
              </div>

              <button onClick={() => deleteHabit(habit.id)} className="btn btn-icon" style={{ color: '#ef4444' }}>
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};
