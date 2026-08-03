import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { useLocalStorage } from './useLocalStorage';
import { DEFAULT_TASKS, PRIORITIES } from '../utils/constants';
import { soundManager } from '../utils/soundUtils';
import { isOverdue, isDueToday, isDueThisWeek } from '../utils/dateUtils';

/**
 * Advanced SaaS Task State Hook for TaskPulse Pro.
 * Handles complete task lifecycle, Kanban board moves, activity logs, pins, favorites, archives, and rich filters.
 */
export const useTasks = (onToast, triggerXP) => {
  const [tasks, setTasks] = useLocalStorage('tasks_list_v2', DEFAULT_TASKS);
  const [activityLog, setActivityLog] = useLocalStorage('activity_log_v2', [
    { id: 'act-1', type: 'created', text: 'TaskPilotAI session initialized', timestamp: new Date().toISOString() }
  ]);

  // Search, Filter & Sorting state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  const [sortOrder, setSortOrder] = useState('desc');

  const logActivity = (type, text) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type, // 'created' | 'completed' | 'edited' | 'deleted' | 'imported' | 'exported'
      text,
      timestamp: new Date().toISOString()
    };
    setActivityLog(prev => [entry, ...prev.slice(0, 49)]); // Keep last 50 activities
  };

  const triggerConfetti = () => {
    try {
      soundManager.playCompleteSound();
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch {
      // Fallback
    }
  };

  // Add Task
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: taskData.title.trim(),
      description: taskData.description ? taskData.description.trim() : '',
      status: taskData.status || 'todo',
      completed: taskData.status === 'completed',
      priority: taskData.priority || 'medium',
      category: taskData.category || 'personal',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
      dueTime: taskData.dueTime || '18:00',
      estimatedTime: parseInt(taskData.estimatedTime || 30, 10),
      actualTime: parseInt(taskData.actualTime || 0, 10),
      pinned: !!taskData.pinned,
      favorite: !!taskData.favorite,
      archived: false,
      tags: Array.isArray(taskData.tags) ? taskData.tags : (taskData.tags ? taskData.tags.split(',').map(t => t.trim()) : []),
      notes: taskData.notes || '',
      createdAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString(),
      subtasks: taskData.subtasks || []
    };

    setTasks(prev => [newTask, ...prev]);
    logActivity('created', `Created task "${newTask.title}"`);
    if (triggerXP) triggerXP(20, 'Task Created');
    if (onToast) onToast('Task created successfully! ✨', 'success');
    return newTask;
  };

  // Update Task
  const updateTask = (taskId, updatedFields) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const isMarkingComplete = updatedFields.status === 'completed' && task.status !== 'completed';
          const updated = {
            ...task,
            ...updatedFields,
            completed: updatedFields.status ? updatedFields.status === 'completed' : task.completed,
            modifiedAt: new Date().toISOString()
          };

          if (isMarkingComplete) {
            triggerConfetti();
            if (triggerXP) triggerXP(50, 'Task Completed');
            logActivity('completed', `Completed task "${task.title}"`);
          } else {
            logActivity('edited', `Updated task "${task.title}"`);
          }

          return updated;
        }
        return task;
      })
    );
    if (onToast) onToast('Task updated', 'info');
  };

  // Change Task Status (for Kanban & List)
  const setTaskStatus = (taskId, newStatus) => {
    const targetTask = tasks.find(t => t.id === taskId);
    if (!targetTask) return;

    const isCompleting = newStatus === 'completed' && targetTask.status !== 'completed';
    
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const updatedSubtasks = isCompleting
            ? (task.subtasks || []).map(s => ({ ...s, completed: true }))
            : task.subtasks;

          return {
            ...task,
            status: newStatus,
            completed: newStatus === 'completed',
            subtasks: updatedSubtasks,
            modifiedAt: new Date().toISOString()
          };
        }
        return task;
      })
    );

    if (isCompleting) {
      triggerConfetti();
      if (triggerXP) triggerXP(50, 'Task Completed');
      logActivity('completed', `Completed task "${targetTask.title}"`);
    } else {
      soundManager.playClickSound();
      logActivity('edited', `Moved "${targetTask.title}" to ${newStatus.replace('_', ' ')}`);
    }
  };

  // Delete Task
  const deleteTask = (taskId) => {
    const target = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));
    if (target) logActivity('deleted', `Deleted task "${target.title}"`);
    if (onToast) onToast('Task removed', 'danger');
  };

  // Toggle Pinned
  const togglePinTask = (taskId) => {
    soundManager.playClickSound();
    setTasks(prev =>
      prev.map(task => (task.id === taskId ? { ...task, pinned: !task.pinned } : task))
    );
  };

  // Toggle Favorite
  const toggleFavoriteTask = (taskId) => {
    soundManager.playClickSound();
    setTasks(prev =>
      prev.map(task => (task.id === taskId ? { ...task, favorite: !task.favorite } : task))
    );
  };

  // Toggle Archive
  const toggleArchiveTask = (taskId) => {
    soundManager.playClickSound();
    setTasks(prev =>
      prev.map(task => (task.id === taskId ? { ...task, archived: !task.archived } : task))
    );
    if (onToast) onToast('Task archive status updated', 'info');
  };

  // Toggle Completed
  const toggleTaskCompleted = (taskId) => {
    const target = tasks.find(t => t.id === taskId);
    if (!target) return;

    const nextCompletedState = !target.completed;
    const nextStatus = nextCompletedState ? 'completed' : 'todo';

    setTaskStatus(taskId, nextStatus);
  };

  // Duplicate Task
  const duplicateTask = (taskId) => {
    const original = tasks.find(t => t.id === taskId);
    if (!original) return;

    const copy = {
      ...original,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: `${original.title} (Copy)`,
      status: 'todo',
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => [copy, ...prev]);
    logActivity('created', `Duplicated task "${original.title}"`);
    if (onToast) onToast('Task duplicated', 'info');
  };

  // Subtasks
  const addSubtask = (taskId, subtaskTitle) => {
    if (!subtaskTitle.trim()) return;

    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const newSubtask = {
            id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            title: subtaskTitle.trim(),
            completed: false
          };
          return { ...task, subtasks: [...(task.subtasks || []), newSubtask] };
        }
        return task;
      })
    );
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const updatedSubtasks = (task.subtasks || []).map(sub =>
            sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
          );
          const allCompleted = updatedSubtasks.length > 0 && updatedSubtasks.every(s => s.completed);

          if (allCompleted && task.status !== 'completed') {
            triggerConfetti();
            if (triggerXP) triggerXP(50, 'All Subtasks Done');
          }

          return {
            ...task,
            subtasks: updatedSubtasks,
            status: allCompleted ? 'completed' : task.status,
            completed: allCompleted ? true : task.completed
          };
        }
        return task;
      })
    );
  };

  const deleteSubtask = (taskId, subtaskId) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            subtasks: (task.subtasks || []).filter(sub => sub.id !== subtaskId)
          };
        }
        return task;
      })
    );
  };

  // Import / Export
  const importTaskList = (importedTasks) => {
    setTasks(importedTasks);
    logActivity('imported', `Imported ${importedTasks.length} tasks`);
    if (onToast) onToast(`Successfully imported ${importedTasks.length} tasks!`, 'success');
  };

  const exportTaskList = () => {
    logActivity('exported', `Exported ${tasks.length} tasks as JSON`);
    return JSON.stringify(tasks, null, 2);
  };

  // Filtered & Sorted Task Computation
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Exclude archived by default unless filtering explicitly for archived
      if (statusFilter !== 'archived' && task.archived) return false;
      if (statusFilter === 'archived' && !task.archived) return false;

      // Fuzzy Search match
      const query = searchQuery.trim().toLowerCase();
      const matchSearch =
        query === '' ||
        task.title.toLowerCase().includes(query) ||
        (task.description && task.description.toLowerCase().includes(query)) ||
        (task.notes && task.notes.toLowerCase().includes(query)) ||
        (task.tags && task.tags.some(tag => tag.toLowerCase().includes(query)));

      // Status Filter
      let matchStatus = true;
      if (statusFilter === 'todo') matchStatus = task.status === 'todo';
      else if (statusFilter === 'in_progress') matchStatus = task.status === 'in_progress';
      else if (statusFilter === 'review') matchStatus = task.status === 'review';
      else if (statusFilter === 'completed') matchStatus = task.status === 'completed';
      else if (statusFilter === 'overdue') matchStatus = isOverdue(task.dueDate, task.completed);
      else if (statusFilter === 'today') matchStatus = isDueToday(task.dueDate);
      else if (statusFilter === 'starred') matchStatus = task.favorite;

      // Category Filter
      const matchCategory = categoryFilter === 'all' || task.category === categoryFilter;

      // Priority Filter
      const matchPriority = priorityFilter === 'all' || task.priority === priorityFilter;

      // Tag Filter
      const matchTag = tagFilter === 'all' || (task.tags && task.tags.includes(tagFilter));

      return matchSearch && matchStatus && matchCategory && matchPriority && matchTag;
    }).sort((a, b) => {
      // Always put Pinned tasks at top
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;

      let comparison = 0;
      if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        comparison = new Date(a.dueDate) - new Date(b.dueDate);
      } else if (sortBy === 'priority') {
        const weightA = PRIORITIES.find(p => p.id === a.priority)?.weight || 0;
        const weightB = PRIORITIES.find(p => p.id === b.priority)?.weight || 0;
        comparison = weightA - weightB;
      } else if (sortBy === 'estimatedTime') {
        comparison = (a.estimatedTime || 0) - (b.estimatedTime || 0);
      } else {
        comparison = new Date(a.createdAt) - new Date(b.createdAt);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [tasks, searchQuery, statusFilter, categoryFilter, priorityFilter, tagFilter, sortBy, sortOrder]);

  // Comprehensive SaaS Statistics Computation
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;
    const pending = tasks.filter(t => t.status === 'todo' || t.status === 'review').length;
    const overdue = tasks.filter(t => isOverdue(t.dueDate, t.completed)).length;
    const dueToday = tasks.filter(t => isDueToday(t.dueDate)).length;
    const dueThisWeek = tasks.filter(t => isDueThisWeek(t.dueDate)).length;
    const highPriority = tasks.filter(t => t.priority === 'high' || t.priority === 'urgent').length;
    const lowPriority = tasks.filter(t => t.priority === 'low' || t.priority === 'medium').length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const avgDailyTasks = (completed / 7).toFixed(1);
    const productivityScore = Math.min(100, Math.round(completionRate * 0.7 + (completed * 5)));

    return {
      total,
      completed,
      inProgress,
      pending,
      overdue,
      dueToday,
      dueThisWeek,
      highPriority,
      lowPriority,
      completionRate,
      avgDailyTasks,
      productivityScore
    };
  }, [tasks]);

  // Extract all unique tags across tasks
  const allTags = useMemo(() => {
    const tagsSet = new Set();
    tasks.forEach(t => {
      if (Array.isArray(t.tags)) {
        t.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    return Array.from(tagsSet);
  }, [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    activityLog,
    allTags,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    tagFilter,
    setTagFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    toggleSortOrder: () => setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc')),
    addTask,
    updateTask,
    setTaskStatus,
    deleteTask,
    togglePinTask,
    toggleFavoriteTask,
    toggleArchiveTask,
    toggleTaskCompleted,
    duplicateTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    importTaskList,
    exportTaskList
  };
};
