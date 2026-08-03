/**
 * Utility functions for date calculations, relative date strings, countdowns, and calendar grids.
 */

export const formatDueDate = (dateString) => {
  if (!dateString) return null;

  const targetDate = new Date(dateString + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = targetDate - today;
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 1 && diffDays <= 7) return `In ${diffDays} days`;
  if (diffDays < -1 && diffDays >= -7) return `${Math.abs(diffDays)} days ago`;

  return targetDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: targetDate.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  });
};

export const isOverdue = (dateString, isCompleted = false) => {
  if (!dateString || isCompleted) return false;
  const targetDate = new Date(dateString + 'T23:59:59');
  const now = new Date();
  return targetDate < now;
};

export const isDueToday = (dateString) => {
  if (!dateString) return false;
  const targetDate = new Date(dateString + 'T00:00:00');
  const today = new Date();
  return (
    targetDate.getDate() === today.getDate() &&
    targetDate.getMonth() === today.getMonth() &&
    targetDate.getFullYear() === today.getFullYear()
  );
};

export const isDueThisWeek = (dateString) => {
  if (!dateString) return false;
  const targetDate = new Date(dateString + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return targetDate >= startOfWeek && targetDate <= endOfWeek;
};

export const getTimeRemaining = (dueDateString, dueTimeString = '23:59') => {
  if (!dueDateString) return null;
  const targetDateTime = new Date(`${dueDateString}T${dueTimeString}:00`);
  const now = new Date();
  const diffMs = targetDateTime - now;

  if (diffMs <= 0) return { hours: 0, minutes: 0, seconds: 0, expired: true };

  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  return { hours, minutes, seconds, expired: false };
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

export const getDaysInMonthGrid = (year, month) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay(); // 0 = Sun

  const calendarDays = [];

  // Previous month padding
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const dayNum = prevMonthLastDay - i;
    const dateStr = new Date(year, month - 1, dayNum).toISOString().split('T')[0];
    calendarDays.push({ day: dayNum, dateStr, isCurrentMonth: false });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    calendarDays.push({ day: d, dateStr, isCurrentMonth: true, isToday: isDueToday(dateStr) });
  }

  // Next month padding to fill grid to 35 or 42 cells
  const remaining = 42 - calendarDays.length;
  for (let n = 1; n <= remaining; n++) {
    const dateStr = new Date(year, month + 1, n).toISOString().split('T')[0];
    calendarDays.push({ day: n, dateStr, isCurrentMonth: false });
  }

  return calendarDays;
};
