// Category definitions with icons and custom color themes
export const CATEGORIES = [
  { id: 'work', label: 'Work', color: '#8b5cf6', icon: 'Briefcase' },
  { id: 'personal', label: 'Personal', color: '#ec4899', icon: 'User' },
  { id: 'shopping', label: 'Shopping', color: '#10b981', icon: 'ShoppingBag' },
  { id: 'health', label: 'Health', color: '#f59e0b', icon: 'Heart' },
  { id: 'study', label: 'Study', color: '#3b82f6', icon: 'BookOpen' },
  { id: 'finance', label: 'Finance', color: '#14b8a6', icon: 'DollarSign' }
];

// Priority definitions with weight for sorting and visual indicator colors
export const PRIORITIES = [
  { id: 'low', label: 'Low', weight: 1, color: '#10b981', badgeClass: 'badge-low' },
  { id: 'medium', label: 'Medium', weight: 2, color: '#3b82f6', badgeClass: 'badge-medium' },
  { id: 'high', label: 'High', weight: 3, color: '#f59e0b', badgeClass: 'badge-high' },
  { id: 'urgent', label: 'Urgent', weight: 4, color: '#ef4444', badgeClass: 'badge-urgent' }
];

// Kanban & Task Statuses
export const TASK_STATUSES = [
  { id: 'todo', label: 'To Do', color: '#64748b' },
  { id: 'in_progress', label: 'In Progress', color: '#3b82f6' },
  { id: 'review', label: 'In Review', color: '#f59e0b' },
  { id: 'completed', label: 'Completed', color: '#10b981' }
];

// Filter options for task list view
export const STATUS_FILTERS = [
  { id: 'all', label: 'All Tasks' },
  { id: 'todo', label: 'To Do' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'review', label: 'In Review' },
  { id: 'completed', label: 'Completed' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'today', label: 'Due Today' },
  { id: 'starred', label: 'Starred / Favorites' },
  { id: 'archived', label: 'Archived' }
];

// Sort criteria
export const SORT_OPTIONS = [
  { id: 'created', label: 'Date Created' },
  { id: 'dueDate', label: 'Due Date' },
  { id: 'priority', label: 'Priority Level' },
  { id: 'title', label: 'Alphabetical (A-Z)' },
  { id: 'estimatedTime', label: 'Estimated Time' }
];

// Motivational Quotes for Dashboard
export const MOTIVATIONAL_QUOTES = [
  { quote: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { quote: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { quote: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King" },
  { quote: "Your future is created by what you do today, not tomorrow.", author: "Robert Kiyosaki" },
  { quote: "Done is better than perfect.", author: "Sheryl Sandberg" }
];

// Achievements & Badges
export const ACHIEVEMENTS = [
  { id: 'streak_7', name: '🔥 7 Day Streak', description: 'Maintained a 7-day task completion streak', xp: 250, icon: 'Flame' },
  { id: 'prod_master', name: '🚀 Productivity Master', description: 'Completed 50+ total tasks', xp: 500, icon: 'Rocket' },
  { id: 'tasks_100', name: '🏆 100 Tasks Completed', description: 'Reached the centennial task milestone', xp: 1000, icon: 'Trophy' },
  { id: 'fast_finisher', name: '⚡ Fast Finisher', description: 'Completed 5 urgent tasks in a single day', xp: 300, icon: 'Zap' },
  { id: 'perfect_week', name: '🌟 Perfect Week', description: 'Cleared all planned tasks for 7 consecutive days', xp: 750, icon: 'Star' }
];

// Accent Theme Options
export const ACCENT_THEMES = [
  { id: 'red', label: 'AI School Red', color: '#df2c2f' },
  { id: 'purple', label: 'Royal Purple', color: '#8b5cf6' },
  { id: 'blue', label: 'Ocean Blue', color: '#3b82f6' },
  { id: 'emerald', label: 'Emerald Green', color: '#10b981' },
  { id: 'rose', label: 'Rose Pink', color: '#f43f5e' }
];

// Initial default tasks
const todayStr = new Date().toISOString().split('T')[0];
const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const nextWeekStr = new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0];

export const DEFAULT_TASKS = [
  {
    id: 'task-101',
    title: 'Design TaskPilotAI UI Components 🎨',
    description: 'Build high-fidelity glassmorphic navigation, Kanban columns, and interactive charts.',
    status: 'in_progress',
    priority: 'urgent',
    category: 'work',
    dueDate: todayStr,
    dueTime: '16:00',
    estimatedTime: 120,
    actualTime: 45,
    pinned: true,
    favorite: true,
    archived: false,
    tags: ['UI/UX', 'React', 'Design'],
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    subtasks: [
      { id: 'sub-1', title: 'Header & Command Palette (Ctrl+K)', completed: true },
      { id: 'sub-2', title: 'Interactive Recharts Dashboard', completed: true },
      { id: 'sub-3', title: 'Drag & Drop Kanban Board', completed: false }
    ],
    notes: 'Remember to test glassmorphism overlays on both dark and light themes.'
  },
  {
    id: 'task-102',
    title: 'Conduct Q3 SaaS Analytics & Funnel Review 📊',
    description: 'Review monthly active users, conversion metrics, and key feature adoption stats.',
    status: 'todo',
    priority: 'high',
    category: 'finance',
    dueDate: tomorrowStr,
    dueTime: '11:30',
    estimatedTime: 60,
    actualTime: 0,
    pinned: true,
    favorite: false,
    archived: false,
    tags: ['Analytics', 'SaaS', 'Metrics'],
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    subtasks: [
      { id: 'sub-4', title: 'Export Stripe subscription reports', completed: false },
      { id: 'sub-5', title: 'Generate retention cohorts chart', completed: false }
    ],
    notes: 'Prepare presentation deck for the leadership sync.'
  },
  {
    id: 'task-103',
    title: 'Evening 30-Min Cardio & Workout 🏋️‍♂️',
    description: 'Complete high-intensity interval training session and stretching routine.',
    status: 'completed',
    priority: 'medium',
    category: 'health',
    dueDate: todayStr,
    dueTime: '18:00',
    estimatedTime: 45,
    actualTime: 45,
    pinned: false,
    favorite: true,
    archived: false,
    tags: ['Fitness', 'Health'],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    subtasks: [
      { id: 'sub-6', title: '15 min Treadmill sprint', completed: true },
      { id: 'sub-7', title: 'Core exercises & cooldown', completed: true }
    ],
    notes: 'Stay hydrated!'
  },
  {
    id: 'task-104',
    title: 'Read Chapter 4: System Architecture Patterns 📚',
    description: 'Study event-driven microservices and local-first data caching models.',
    status: 'todo',
    priority: 'low',
    category: 'study',
    dueDate: nextWeekStr,
    dueTime: '20:00',
    estimatedTime: 90,
    actualTime: 0,
    pinned: false,
    favorite: false,
    archived: false,
    tags: ['Learning', 'Engineering'],
    createdAt: new Date().toISOString(),
    subtasks: [],
    notes: ''
  }
];
