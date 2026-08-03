import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { soundManager } from '../utils/soundUtils';

const DEFAULT_HABITS = [
  { id: 'hab-1', name: 'Morning Meditation (10 min)', category: 'health', streak: 12, completedToday: true, icon: 'Brain' },
  { id: 'hab-2', name: 'Read 15 Pages of Book', category: 'study', streak: 8, completedToday: true, icon: 'Book' },
  { id: 'hab-3', name: 'Drink 3L Water', category: 'health', streak: 5, completedToday: false, icon: 'Droplet' },
  { id: 'hab-4', name: 'No Sugar / Fasting', category: 'health', streak: 14, completedToday: false, icon: 'Zap' }
];

export const useHabits = (onToast, triggerXP) => {
  const [habits, setHabits] = useLocalStorage('taskpulse_habits_v2', DEFAULT_HABITS);

  const toggleHabit = (habitId) => {
    soundManager.playClickSound();
    setHabits(prev =>
      prev.map(h => {
        if (h.id === habitId) {
          const nextState = !h.completedToday;
          const newStreak = nextState ? h.streak + 1 : Math.max(0, h.streak - 1);

          if (nextState) {
            soundManager.playCompleteSound();
            if (triggerXP) triggerXP(30, 'Habit Checked');
            if (onToast) onToast(`🔥 Habit completed! ${newStreak}-day streak!`, 'success');
          }

          return { ...h, completedToday: nextState, streak: newStreak };
        }
        return h;
      })
    );
  };

  const addHabit = (name, category = 'personal', icon = 'Activity') => {
    if (!name.trim()) return;
    const newHabit = {
      id: `hab-${Date.now()}`,
      name: name.trim(),
      category,
      streak: 0,
      completedToday: false,
      icon
    };
    setHabits(prev => [...prev, newHabit]);
    if (onToast) onToast('New habit added!', 'success');
  };

  const deleteHabit = (habitId) => {
    setHabits(prev => prev.filter(h => h.id !== habitId));
    if (onToast) onToast('Habit removed', 'info');
  };

  const completedCount = useMemo(() => habits.filter(h => h.completedToday).length, [habits]);

  return {
    habits,
    completedCount,
    totalCount: habits.length,
    toggleHabit,
    addHabit,
    deleteHabit
  };
};
