// Dashboard Stats
export const dashboardStats = [
  { id: 'productivity', label: 'Productivity Score', value: 87, suffix: '%', icon: 'Zap', trend: '+12%', trendUp: true },
  { id: 'tasks', label: 'Tasks Completed', value: 142, suffix: '', icon: 'CheckCircle2', trend: '+8', trendUp: true },
  { id: 'streak', label: 'Coding Streak', value: 23, suffix: ' days', icon: 'Flame', trend: '+5', trendUp: true },
  { id: 'focus', label: 'Focus Hours', value: 34.5, suffix: 'h', icon: 'Clock', trend: '+3.2h', trendUp: true },
  { id: 'projects', label: 'Active Projects', value: 7, suffix: '', icon: 'FolderGit2', trend: '+2', trendUp: true },
];

// Weekly Coding Analytics
export const weeklyAnalytics = [
  { day: 'Mon', hours: 6.5, commits: 12, tasks: 5 },
  { day: 'Tue', hours: 8.2, commits: 18, tasks: 7 },
  { day: 'Wed', hours: 5.1, commits: 8, tasks: 3 },
  { day: 'Thu', hours: 9.0, commits: 22, tasks: 9 },
  { day: 'Fri', hours: 7.3, commits: 15, tasks: 6 },
  { day: 'Sat', hours: 4.0, commits: 6, tasks: 2 },
  { day: 'Sun', hours: 3.5, commits: 4, tasks: 1 },
];

// Monthly Productivity
export const monthlyProductivity = [
  { week: 'W1', score: 72, target: 80 },
  { week: 'W2', score: 78, target: 80 },
  { week: 'W3', score: 85, target: 80 },
  { week: 'W4', score: 82, target: 80 },
  { week: 'W5', score: 91, target: 85 },
  { week: 'W6', score: 87, target: 85 },
  { week: 'W7', score: 93, target: 85 },
  { week: 'W8', score: 89, target: 85 },
];

// GitHub-style contribution heatmap data (last 52 weeks)
export const generateHeatmapData = () => {
  const data = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    let intensity = 0;
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      intensity = Math.floor(Math.random() * 5);
    } else {
      intensity = Math.floor(Math.random() * 3);
    }
    data.push({
      date: date.toISOString().split('T')[0],
      count: intensity,
      dayOfWeek,
    });
  }
  return data;
};

// Time Distribution
export const timeDistribution = [
  { name: 'Coding', value: 45, color: '#22c55e' },
  { name: 'Review', value: 20, color: '#3b82f6' },
  { name: 'Meetings', value: 15, color: '#f59e0b' },
  { name: 'Learning', value: 12, color: '#a855f7' },
  { name: 'Other', value: 8, color: '#6b7280' },
];

// Tasks
export const initialTasks = [
  { id: '1', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment', status: 'todo', priority: 'high', deadline: '2026-05-28', tags: ['devops', 'automation'] },
  { id: '2', title: 'Implement user authentication', description: 'Add JWT-based authentication with refresh tokens', status: 'todo', priority: 'high', deadline: '2026-05-30', tags: ['backend', 'security'] },
  { id: '3', title: 'Design system documentation', description: 'Create comprehensive docs for the component library', status: 'todo', priority: 'medium', deadline: '2026-06-01', tags: ['docs', 'design'] },
  { id: '4', title: 'API rate limiting', description: 'Implement Redis-based rate limiting for all endpoints', status: 'inprogress', priority: 'high', deadline: '2026-05-26', tags: ['backend', 'performance'] },
  { id: '5', title: 'Dashboard analytics charts', description: 'Build interactive charts with Recharts for the analytics page', status: 'inprogress', priority: 'medium', deadline: '2026-05-27', tags: ['frontend', 'charts'] },
  { id: '6', title: 'WebSocket integration', description: 'Set up real-time notifications using WebSocket connections', status: 'inprogress', priority: 'medium', deadline: '2026-05-29', tags: ['backend', 'realtime'] },
  { id: '7', title: 'Unit tests for auth module', description: 'Write comprehensive tests for authentication flows', status: 'done', priority: 'high', deadline: '2026-05-20', tags: ['testing'] },
  { id: '8', title: 'Landing page redesign', description: 'Redesign the landing page with new branding', status: 'done', priority: 'low', deadline: '2026-05-18', tags: ['frontend', 'design'] },
  { id: '9', title: 'Database migration script', description: 'Create migration scripts for PostgreSQL schema changes', status: 'done', priority: 'medium', deadline: '2026-05-19', tags: ['database'] },
  { id: '10', title: 'Performance optimization', description: 'Optimize bundle size and lazy loading', status: 'done', priority: 'medium', deadline: '2026-05-21', tags: ['frontend', 'performance'] },
];

// AI Chat Messages
export const initialAIMessages = [
  {
    id: '1',
    role: 'assistant',
    content: "Hello! I'm your AI coding assistant. I can help you with code reviews, debugging, architecture decisions, and productivity tips. What would you like to work on today?",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    role: 'user',
    content: 'Can you help me optimize this React component for better performance?',
    timestamp: new Date(Date.now() - 3500000).toISOString(),
  },
  {
    id: '3',
    role: 'assistant',
    content: "Of course! Here are some key strategies for optimizing React components:\n\n```javascript\n// 1. Use React.memo for expensive components\nconst ExpensiveComponent = React.memo(({ data }) => {\n  return <div>{/* complex rendering */}</div>;\n});\n\n// 2. useMemo for expensive calculations\nconst processedData = useMemo(() => {\n  return data.filter(item => item.active).map(transform);\n}, [data]);\n\n// 3. useCallback for event handlers\nconst handleClick = useCallback((id) => {\n  setItems(prev => prev.filter(item => item.id !== id));\n}, []);\n```\n\nWould you like me to review a specific component?",
    timestamp: new Date(Date.now() - 3400000).toISOString(),
  },
];

export const aiPromptSuggestions = [
  'Review my code for potential issues',
  'Help me write unit tests',
  'Explain this error message',
  'Suggest architecture improvements',
  'Generate API documentation',
  'Optimize database queries',
];

// Analytics Data
export const languageUsage = [
  { name: 'JavaScript', hours: 45, percentage: 35, color: '#f7df1e' },
  { name: 'TypeScript', hours: 32, percentage: 25, color: '#3178c6' },
  { name: 'Python', hours: 20, percentage: 15, color: '#3776ab' },
  { name: 'React/JSX', hours: 18, percentage: 14, color: '#61dafb' },
  { name: 'CSS', hours: 8, percentage: 6, color: '#264de4' },
  { name: 'Other', hours: 6, percentage: 5, color: '#6b7280' },
];

export const dailyProductivity = [
  { date: 'May 15', score: 72, hours: 6.5 },
  { date: 'May 16', score: 85, hours: 8.0 },
  { date: 'May 17', score: 68, hours: 5.5 },
  { date: 'May 18', score: 91, hours: 9.2 },
  { date: 'May 19', score: 78, hours: 7.0 },
  { date: 'May 20', score: 88, hours: 8.5 },
  { date: 'May 21', score: 95, hours: 9.8 },
  { date: 'May 22', score: 82, hours: 7.5 },
];

export const weeklyConsistency = [
  { week: 'Week 1', days: 5, target: 5 },
  { week: 'Week 2', days: 6, target: 5 },
  { week: 'Week 3', days: 4, target: 5 },
  { week: 'Week 4', days: 7, target: 5 },
];

// Notes
export const initialNotes = [
  {
    id: '1',
    title: 'React Performance Tips',
    content: '# React Performance Tips\n\n## Memoization\n- Use `React.memo` for pure components\n- Use `useMemo` for expensive computations\n- Use `useCallback` for event handlers\n\n## Code Splitting\n```javascript\nconst LazyComponent = React.lazy(() => import("./Component"));\n```\n\n## Virtual Scrolling\nFor large lists, consider `react-window` or `react-virtuoso`.\n\n## Key Takeaways\n- Profile before optimizing\n- Avoid premature optimization\n- Measure with React DevTools Profiler',
    folder: 'React',
    tags: ['react', 'performance', 'optimization'],
    isPinned: true,
    createdAt: '2026-05-15T10:00:00Z',
    updatedAt: '2026-05-20T14:30:00Z',
  },
  {
    id: '2',
    title: 'Git Workflow Cheatsheet',
    content: '# Git Workflow\n\n## Branch Naming\n- `feature/` - New features\n- `fix/` - Bug fixes\n- `chore/` - Maintenance tasks\n\n## Commands\n```bash\n# Interactive rebase\ngit rebase -i HEAD~3\n\n# Stash with message\ngit stash push -m "WIP: feature"\n\n# Cherry pick\ngit cherry-pick <commit-hash>\n```\n\n## PR Checklist\n- [ ] Tests passing\n- [ ] Code reviewed\n- [ ] Documentation updated',
    folder: 'DevOps',
    tags: ['git', 'workflow', 'cheatsheet'],
    isPinned: true,
    createdAt: '2026-05-10T09:00:00Z',
    updatedAt: '2026-05-18T11:00:00Z',
  },
  {
    id: '3',
    title: 'API Design Patterns',
    content: '# API Design Patterns\n\n## RESTful Best Practices\n- Use nouns for resources\n- HTTP methods for actions\n- Proper status codes\n\n## Response Format\n```json\n{\n  "status": "success",\n  "data": {},\n  "meta": {\n    "page": 1,\n    "total": 100\n  }\n}\n```\n\n## Authentication\n- JWT tokens for stateless auth\n- Refresh token rotation\n- Rate limiting per API key',
    folder: 'Backend',
    tags: ['api', 'rest', 'backend'],
    isPinned: false,
    createdAt: '2026-05-12T15:00:00Z',
    updatedAt: '2026-05-19T16:00:00Z',
  },
  {
    id: '4',
    title: 'CSS Grid Layouts',
    content: '# CSS Grid Layouts\n\n## Basic Grid\n```css\n.container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n```\n\n## Bento Grid\n```css\n.bento {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 200px;\n}\n\n.bento .wide {\n  grid-column: span 2;\n}\n\n.bento .tall {\n  grid-row: span 2;\n}\n```',
    folder: 'Frontend',
    tags: ['css', 'grid', 'layout'],
    isPinned: false,
    createdAt: '2026-05-08T12:00:00Z',
    updatedAt: '2026-05-14T10:00:00Z',
  },
];

export const noteFolders = ['All Notes', 'React', 'DevOps', 'Backend', 'Frontend', 'Database', 'Testing'];

// Navigation Items
export const navItems = [
  { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/tasks', label: 'Tasks', icon: 'KanbanSquare' },
  { path: '/ai', label: 'AI Workspace', icon: 'Bot' },
  { path: '/analytics', label: 'Analytics', icon: 'BarChart3' },
  { path: '/notes', label: 'Notes', icon: 'StickyNote' },
];

export const bottomNavItems = [
  { path: '/settings', label: 'Settings', icon: 'Settings' },
  { path: '/profile', label: 'Profile', icon: 'User' },
];

// User Profile
export const mockUser = {
  name: 'Madhav Tiwari',
  email: 'madhav@devsden.io',
  avatar: null,
  role: 'Full Stack Developer',
  bio: 'Passionate developer building modern web applications. Open source contributor and lifelong learner.',
  joinedDate: '2026-01-15',
  stats: {
    totalCommits: 1247,
    totalProjects: 12,
    streak: 23,
    contributions: 890,
  },
  skills: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'Docker', 'AWS'],
};

// Notifications
export const mockNotifications = [
  { id: '1', title: 'Task completed', message: 'Unit tests for auth module marked as done', time: '5 min ago', read: false, type: 'success' },
  { id: '2', title: 'New comment', message: 'Alex commented on your PR #42', time: '15 min ago', read: false, type: 'info' },
  { id: '3', title: 'Streak milestone', message: 'You reached a 23-day coding streak! 🔥', time: '1 hour ago', read: true, type: 'success' },
  { id: '4', title: 'Deadline approaching', message: 'API rate limiting due in 2 days', time: '2 hours ago', read: true, type: 'warning' },
  { id: '5', title: 'Build failed', message: 'CI pipeline failed on branch feature/auth', time: '3 hours ago', read: true, type: 'error' },
];

// Command Palette Actions
export const commandActions = [
  { id: 'dashboard', label: 'Go to Dashboard', icon: 'LayoutDashboard', shortcut: 'G D', type: 'navigation', path: '/' },
  { id: 'tasks', label: 'Go to Tasks', icon: 'KanbanSquare', shortcut: 'G T', type: 'navigation', path: '/tasks' },
  { id: 'ai', label: 'Go to AI Workspace', icon: 'Bot', shortcut: 'G A', type: 'navigation', path: '/ai' },
  { id: 'analytics', label: 'Go to Analytics', icon: 'BarChart3', shortcut: 'G N', type: 'navigation', path: '/analytics' },
  { id: 'notes', label: 'Go to Notes', icon: 'StickyNote', shortcut: 'G O', type: 'navigation', path: '/notes' },
  { id: 'settings', label: 'Go to Settings', icon: 'Settings', shortcut: 'G S', type: 'navigation', path: '/settings' },
  { id: 'new-task', label: 'Create New Task', icon: 'Plus', shortcut: 'N T', type: 'action' },
  { id: 'new-note', label: 'Create New Note', icon: 'FilePlus', shortcut: 'N N', type: 'action' },
  { id: 'toggle-sidebar', label: 'Toggle Sidebar', icon: 'PanelLeftClose', shortcut: 'Ctrl B', type: 'action' },
  { id: 'toggle-theme', label: 'Toggle Theme', icon: 'Moon', shortcut: 'Ctrl T', type: 'action' },
];

// Keyboard Shortcuts
export const keyboardShortcuts = [
  { keys: ['Ctrl', 'K'], action: 'Open command palette' },
  { keys: ['Ctrl', 'B'], action: 'Toggle sidebar' },
  { keys: ['Ctrl', 'T'], action: 'Toggle theme' },
  { keys: ['G', 'D'], action: 'Go to Dashboard' },
  { keys: ['G', 'T'], action: 'Go to Tasks' },
  { keys: ['G', 'A'], action: 'Go to AI Workspace' },
  { keys: ['G', 'N'], action: 'Go to Analytics' },
  { keys: ['G', 'O'], action: 'Go to Notes' },
  { keys: ['G', 'S'], action: 'Go to Settings' },
  { keys: ['N', 'T'], action: 'New Task' },
  { keys: ['N', 'N'], action: 'New Note' },
  { keys: ['Esc'], action: 'Close modal/palette' },
];
