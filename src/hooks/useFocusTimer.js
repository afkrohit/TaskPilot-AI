import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { soundManager } from '../utils/soundUtils';

/**
 * Pomodoro Focus Timer & Stopwatch Hook for TaskPulse Pro.
 * Supports Work (25 min), Short Break (5 min), Long Break (15 min), Deep Work, and session stats.
 */
export const useFocusTimer = (onToast, triggerXP) => {
  const [mode, setMode] = useState('work'); // 'work' | 'shortBreak' | 'longBreak'
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useLocalStorage('focus_sessions_completed_v2', 4);
  const [todayGoalMinutes] = useState(120);
  const [totalFocusMinutes, setTotalFocusMinutes] = useLocalStorage('focus_total_minutes_v2', 110);

  const timerRef = useRef(null);

  useEffect(() => {
    let targetSec = 25 * 60;
    if (mode === 'shortBreak') targetSec = 5 * 60;
    if (mode === 'longBreak') targetSec = 15 * 60;

    setDurationMinutes(targetSec / 60);
    setTimeLeft(targetSec);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            soundManager.playLevelUpSound();

            if (mode === 'work') {
              setSessionsCompleted(c => c + 1);
              setTotalFocusMinutes(m => m + durationMinutes);
              if (triggerXP) triggerXP(100, 'Completed 25-min Focus Session');
              if (onToast) onToast('🎯 Focus Session Completed! Time for a break.', 'success');
            } else {
              if (onToast) onToast('⚡ Break finished! Ready to lock back in?', 'info');
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, mode, durationMinutes]);

  const toggleTimer = () => {
    soundManager.playClickSound();
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    soundManager.playClickSound();
    setIsRunning(false);
    setTimeLeft(durationMinutes * 60);
  };

  const switchMode = (newMode) => {
    soundManager.playClickSound();
    setMode(newMode);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPercent = Math.round(((durationMinutes * 60 - timeLeft) / (durationMinutes * 60)) * 100);

  return {
    mode,
    timeLeft,
    formattedTime: formatTime(timeLeft),
    isRunning,
    progressPercent,
    sessionsCompleted,
    totalFocusMinutes,
    todayGoalMinutes,
    toggleTimer,
    resetTimer,
    switchMode
  };
};
