import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Flame, CheckCircle2, Award, Zap } from 'lucide-react';
import { useFocusTimer } from '../hooks/useFocusTimer';

export const FocusView = ({ onToast, triggerXP }) => {
  const {
    mode,
    formattedTime,
    isRunning,
    progressPercent,
    sessionsCompleted,
    totalFocusMinutes,
    todayGoalMinutes,
    toggleTimer,
    resetTimer,
    switchMode
  } = useFocusTimer(onToast, triggerXP);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
      
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Deep Work Focus Studio</h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Eliminate distractions and execute high-value work blocks
        </p>
      </div>

      {/* Main Timer Glass Card */}
      <div className="glass-card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        
        {/* Mode Selector Tabs */}
        <div style={{ display: 'inline-flex', gap: '0.5rem', background: 'var(--bg-input)', padding: '0.35rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
          {[
            { id: 'work', label: 'Deep Work (25m)' },
            { id: 'shortBreak', label: 'Short Break (5m)' },
            { id: 'longBreak', label: 'Long Break (15m)' }
          ].map(m => (
            <button
              key={m.id}
              onClick={() => switchMode(m.id)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                backgroundColor: mode === m.id ? 'var(--accent-primary)' : 'transparent',
                color: mode === m.id ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Big Animated Clock Ring */}
        <div style={{ position: 'relative', width: '220px', height: '220px', margin: '1rem 0' }}>
          <svg width="220" height="220" viewBox="0 0 220 220">
            <circle cx="110" cy="110" r="95" stroke="var(--border-color)" strokeWidth="12" fill="none" />
            <circle
              cx="110"
              cy="110"
              r="95"
              stroke="var(--accent-primary)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={597}
              strokeDashoffset={597 - (597 * progressPercent) / 100}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>

          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '3rem', fontWeight: 800, fontFamily: 'monospace', letterSpacing: '-0.05em' }}>
              {formattedTime}
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
              {isRunning ? 'FOCUS SESSION IN PROGRESS' : 'PAUSED'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={toggleTimer}
            className="btn btn-primary"
            style={{ padding: '0.85rem 2rem', fontSize: '1.1rem', borderRadius: 'var(--radius-full)' }}
          >
            {isRunning ? <Pause size={22} /> : <Play size={22} />}
            <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
          </button>

          <button
            onClick={resetTimer}
            className="btn btn-secondary"
            style={{ padding: '0.85rem', borderRadius: 'var(--radius-full)' }}
            title="Reset timer"
          >
            <RotateCcw size={20} />
          </button>
        </div>

      </div>

      {/* Focus Stats Summary Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <Zap size={22} style={{ color: 'var(--accent-primary)', marginBottom: '0.35rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{sessionsCompleted}</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Sessions Completed Today</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <Award size={22} style={{ color: '#10b981', marginBottom: '0.35rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalFocusMinutes} mins</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Total Focus Time</span>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <Flame size={22} style={{ color: '#f59e0b', marginBottom: '0.35rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{Math.round((totalFocusMinutes / todayGoalMinutes) * 100)}%</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Daily Focus Goal ({todayGoalMinutes}m)</span>
        </div>
      </div>

    </div>
  );
};
