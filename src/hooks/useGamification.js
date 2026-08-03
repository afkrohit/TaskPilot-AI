import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { ACHIEVEMENTS } from '../utils/constants';
import { soundManager } from '../utils/soundUtils';

/**
 * Gamification state hook for TaskPulse Pro.
 * Tracks XP points, Level calculation, Daily streaks, and unlocked Achievement Badges.
 */
export const useGamification = (onToast) => {
  const [xp, setXp] = useLocalStorage('taskpulse_xp_v2', 450);
  const [streak, setStreak] = useLocalStorage('taskpulse_streak_v2', 7);
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useLocalStorage('taskpulse_badges_v2', ['streak_7']);

  // Level formula: level = Math.floor(XP / 250) + 1
  const level = useMemo(() => Math.floor(xp / 250) + 1, [xp]);
  const currentLevelXp = useMemo(() => xp % 250, [xp]);
  const xpProgressPercent = useMemo(() => Math.round((currentLevelXp / 250) * 100), [currentLevelXp]);

  const addXP = (amount, reason = '') => {
    setXp(prev => {
      const newXp = prev + amount;
      const prevLevel = Math.floor(prev / 250) + 1;
      const newLevel = Math.floor(newXp / 250) + 1;

      if (newLevel > prevLevel) {
        soundManager.playLevelUpSound();
        if (onToast) onToast(`🎉 LEVEL UP! You reached Level ${newLevel}!`, 'success');
      } else if (reason && onToast) {
        onToast(`+${amount} XP (${reason})`, 'info');
      }
      return newXp;
    });
  };

  const unlockBadge = (badgeId) => {
    if (!unlockedBadgeIds.includes(badgeId)) {
      setUnlockedBadgeIds(prev => [...prev, badgeId]);
      const badge = ACHIEVEMENTS.find(a => a.id === badgeId);
      if (badge) {
        soundManager.playLevelUpSound();
        addXP(badge.xp, `Unlocked ${badge.name}`);
        if (onToast) onToast(`🏆 Badge Unlocked: ${badge.name}!`, 'success');
      }
    }
  };

  const badges = useMemo(() => {
    return ACHIEVEMENTS.map(badge => ({
      ...badge,
      unlocked: unlockedBadgeIds.includes(badge.id)
    }));
  }, [unlockedBadgeIds]);

  return {
    xp,
    level,
    streak,
    xpProgressPercent,
    currentLevelXp,
    badges,
    addXP,
    unlockBadge
  };
};
