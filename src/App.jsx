import React, { useState, useCallback, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { useTasks } from './hooks/useTasks';
import { useGamification } from './hooks/useGamification';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';

import { DashboardView } from './components/DashboardView';
import { KanbanBoardView } from './components/KanbanBoardView';
import { CalendarView } from './components/CalendarView';
import { TableView } from './components/TableView';
import { AnalyticsView } from './components/AnalyticsView';
import { HabitsView } from './components/HabitsView';
import { FocusView } from './components/FocusView';
import { SettingsView } from './components/SettingsView';

import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { TaskInput } from './components/TaskInput';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { TaskModal } from './components/TaskModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { BadgesModal } from './components/BadgesModal';
import { Toast } from './components/Toast';
import { ConfirmModal } from './components/ConfirmModal';

export function App() {
  const { theme, setTheme, toggleTheme, accent, setAccent } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  // Modal Open States
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isBadgesModalOpen, setIsBadgesModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: null });

  // Notification Helper
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  // Gamification Engine Hook
  const { xp, level, streak, xpProgressPercent, currentLevelXp, badges, addXP } = useGamification(showToast);

  // Tasks Data Hook
  const {
    tasks,
    allTasks,
    activityLog,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    sortOrder,
    toggleSortOrder,
    addTask,
    updateTask,
    setTaskStatus,
    deleteTask,
    togglePinTask,
    toggleFavoriteTask,
    toggleTaskCompleted,
    duplicateTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    markAllCompleted,
    clearCompletedTasks,
    importTaskList,
    exportTaskList
  } = useTasks(showToast, addXP);

  // Keyboard Shortcuts Listener (N, /, Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target.tagName.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') return;

      if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setTaskToEdit(null);
        setIsTaskModalOpen(true);
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenEditTask = (task) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenNewTask = () => {
    setTaskToEdit(null);
    setIsTaskModalOpen(true);
  };

  const handleSaveTaskModal = (taskData) => {
    if (taskData.id) {
      updateTask(taskData.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  const handleDeleteTaskPrompt = (taskId) => {
    const target = allTasks.find(t => t.id === taskId);
    setConfirmModal({
      isOpen: true,
      title: 'Delete Task',
      message: `Are you sure you want to delete "${target?.title || 'this task'}"?`,
      confirmText: 'Delete Task',
      onConfirm: () => deleteTask(taskId)
    });
  };

  const handleResetData = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Reset All Data',
      message: 'This will reset all tasks, habits, and XP to factory defaults. Continue?',
      confirmText: 'Reset Data',
      onConfirm: () => {
        localStorage.clear();
        window.location.reload();
      }
    });
  };

  return (
    <div className="app-shell">
      <div className="main-content">
        <div className="content-container">
          
          {/* Top Glass Navbar */}
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            xp={xp}
            level={level}
            streak={streak}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenNewTask={handleOpenNewTask}
            onOpenAIModal={() => setIsAIModalOpen(true)}
            onOpenBadgesModal={() => setIsBadgesModalOpen(true)}
          />

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            
            {/* Desktop Navigation Sidebar */}
            <div className="hide-mobile">
              <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                streak={streak}
                stats={stats}
              />
            </div>

            {/* Dynamic Active Tab View Content */}
            <main style={{ flex: 1, minWidth: 0 }}>
              {activeTab === 'dashboard' && (
                <DashboardView
                  tasks={tasks}
                  allTasks={allTasks}
                  stats={stats}
                  streak={streak}
                  xp={xp}
                  level={level}
                  activityLog={activityLog}
                  onOpenNewTask={handleOpenNewTask}
                  onOpenFocus={() => setActiveTab('focus')}
                  onSelectDate={() => setActiveTab('calendar')}
                  onToggleComplete={toggleTaskCompleted}
                />
              )}

              {activeTab === 'list' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <TaskInput onAddTask={addTask} />

                  <FilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusChange={setStatusFilter}
                    categoryFilter={categoryFilter}
                    onCategoryChange={setCategoryFilter}
                    priorityFilter={priorityFilter}
                    onPriorityChange={setPriorityFilter}
                    sortBy={sortBy}
                    onSortByChange={setSortBy}
                    sortOrder={sortOrder}
                    onToggleSortOrder={toggleSortOrder}
                    allTasksCount={allTasks.length}
                  />

                  <TaskList
                    tasks={tasks}
                    totalTasksCount={allTasks.length}
                    onToggleCompleted={toggleTaskCompleted}
                    onUpdateTask={updateTask}
                    onDeleteTask={handleDeleteTaskPrompt}
                    onDuplicateTask={duplicateTask}
                    onAddSubtask={addSubtask}
                    onToggleSubtask={toggleSubtask}
                    onDeleteSubtask={deleteSubtask}
                    onMarkAllCompleted={markAllCompleted}
                    onConfirmClearCompleted={clearCompletedTasks}
                  />
                </div>
              )}

              {activeTab === 'board' && (
                <KanbanBoardView
                  tasks={allTasks}
                  onSetStatus={setTaskStatus}
                  onOpenEditTask={handleOpenEditTask}
                  onDeleteTask={handleDeleteTaskPrompt}
                  onTogglePin={togglePinTask}
                  onToggleFavorite={toggleFavoriteTask}
                  onOpenNewTask={handleOpenNewTask}
                />
              )}

              {activeTab === 'calendar' && (
                <CalendarView
                  tasks={allTasks}
                  onOpenNewTask={handleOpenNewTask}
                  onOpenEditTask={handleOpenEditTask}
                />
              )}

              {activeTab === 'table' && (
                <TableView
                  tasks={tasks}
                  onOpenEditTask={handleOpenEditTask}
                  onDeleteTask={handleDeleteTaskPrompt}
                  onToggleComplete={toggleTaskCompleted}
                  onTogglePin={togglePinTask}
                  onToggleFavorite={toggleFavoriteTask}
                />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsView
                  allTasks={allTasks}
                  stats={stats}
                  streak={streak}
                />
              )}

              {activeTab === 'habits' && (
                <HabitsView
                  onToast={showToast}
                  triggerXP={addXP}
                />
              )}

              {activeTab === 'focus' && (
                <FocusView
                  onToast={showToast}
                  triggerXP={addXP}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  theme={theme}
                  setTheme={setTheme}
                  accent={accent}
                  setAccent={setAccent}
                  exportTasks={exportTaskList}
                  importTasks={importTaskList}
                  onResetData={handleResetData}
                  onToast={showToast}
                />
              )}
            </main>

          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="show-mobile-only">
        <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Interactive Command & Feature Modals */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        allTasks={allTasks}
        onSelectTask={(task) => handleOpenEditTask(task)}
        onOpenNewTask={handleOpenNewTask}
        onOpenAIModal={() => setIsAIModalOpen(true)}
        onToggleTheme={toggleTheme}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        taskToEdit={taskToEdit}
        onSaveTask={handleSaveTaskModal}
      />

      <AIAssistantModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onAddTask={addTask}
        onToast={showToast}
      />

      <BadgesModal
        isOpen={isBadgesModalOpen}
        onClose={() => setIsBadgesModalOpen(false)}
        xp={xp}
        level={level}
        streak={streak}
        xpProgressPercent={xpProgressPercent}
        currentLevelXp={currentLevelXp}
        badges={badges}
      />

      {/* Floating Toast & Confirm Modals */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        onConfirm={confirmModal.onConfirm || (() => {})}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

export default App;
