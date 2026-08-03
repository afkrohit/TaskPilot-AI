import React from 'react';
import { Target, CheckCircle2, Clock, ListChecks, Flame } from 'lucide-react';

/**
 * StatsOverview displays real-time task metrics, visual progress bar,
 * and completion breakdown.
 */
export const StatsOverview = ({ stats }) => {
  const { total, completed, active, completionPercentage, totalSubtasks, completedSubtasks } = stats;

  return (
    <div className="glass-card" style={{ padding: '1.25rem 1.5rem' }}>
      {/* Progress Header & Percentage */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Target size={18} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Today's Progress</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          {completionPercentage === 100 && total > 0 && (
            <Flame size={18} style={{ color: '#f59e0b', animation: 'pulseGlow 1.5s infinite' }} />
          )}
          <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-primary)' }}>
            {completionPercentage}%
          </span>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div
        style={{
          width: '100%',
          height: '10px',
          backgroundColor: 'var(--bg-input)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          marginBottom: '1.25rem'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${completionPercentage}%`,
            background: 'var(--accent-gradient)',
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
      </div>

      {/* Metrics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '0.75rem'
        }}
      >
        {/* Total Tasks */}
        <div
          style={{
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--bg-input)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div
            style={{
              padding: '0.4rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              color: 'var(--accent-primary)'
            }}
          >
            <ListChecks size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{total}</div>
          </div>
        </div>

        {/* Active Tasks */}
        <div
          style={{
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--bg-input)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div
            style={{
              padding: '0.4rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-warning-bg)',
              color: 'var(--color-warning)'
            }}
          >
            <Clock size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Active</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{active}</div>
          </div>
        </div>

        {/* Completed Tasks */}
        <div
          style={{
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--bg-input)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div
            style={{
              padding: '0.4rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-success-bg)',
              color: 'var(--color-success)'
            }}
          >
            <CheckCircle2 size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{completed}</div>
          </div>
        </div>

        {/* Subtask Ratio */}
        {totalSubtasks > 0 && (
          <div
            style={{
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-input)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}
          >
            <div
              style={{
                padding: '0.4rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-info-bg)',
                color: 'var(--color-info)'
              }}
            >
              <Target size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Subtasks</div>
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>
                {completedSubtasks}/{totalSubtasks}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
