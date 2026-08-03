import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Flame, Star, Award, Zap, X, Lock, CheckCircle2 } from 'lucide-react';

export const BadgesModal = ({ isOpen, onClose, xp, level, streak, xpProgressPercent, currentLevelXp, badges }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 120,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card"
          style={{
            width: '100%',
            maxWidth: '650px',
            padding: '1.75rem',
            borderRadius: 'var(--radius-xl)'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Trophy size={24} style={{ color: '#f59e0b' }} />
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Achievements & Gamification</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Level up your productivity XP and unlock badges</p>
              </div>
            </div>

            <button onClick={onClose} className="btn btn-icon">
              <X size={20} />
            </button>
          </div>

          {/* Level Progress Banner */}
          <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', background: 'var(--bg-input)', border: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div>
                <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>Level {level} Master</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>({xp} Total XP)</span>
              </div>
              <span style={{ fontWeight: 800, color: 'var(--accent-primary)', fontSize: '0.9rem' }}>{currentLevelXp} / 250 XP</span>
            </div>

            <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--bg-hover)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${xpProgressPercent}%`, backgroundColor: 'var(--accent-primary)', transition: 'width 0.5s ease' }} />
            </div>
          </div>

          {/* Badges Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {badges.map(badge => (
              <div
                key={badge.id}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: badge.unlocked ? '1px solid #f59e0b' : '1px solid var(--border-color)',
                  backgroundColor: badge.unlocked ? 'rgba(245,158,11,0.1)' : 'var(--bg-input)',
                  opacity: badge.unlocked ? 1 : 0.6,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem'
                }}
              >
                <div style={{ fontSize: '1.5rem' }}>
                  {badge.unlocked ? <Award size={28} style={{ color: '#f59e0b' }} /> : <Lock size={24} style={{ color: 'var(--text-muted)' }} />}
                </div>

                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.2rem' }}>{badge.name}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>{badge.description}</p>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: badge.unlocked ? '#f59e0b' : 'var(--text-muted)' }}>
                    +{badge.xp} XP {badge.unlocked ? '• Unlocked' : '• Locked'}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
