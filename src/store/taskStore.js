import { create } from 'zustand';
import { initialTasks } from '../constants/mockData';
import { generateId } from '../utils/helpers';

export const useTaskStore = create((set, get) => ({
  tasks: initialTasks,
  searchQuery: '',
  filterPriority: 'all',

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterPriority: (priority) => set({ filterPriority: priority }),

  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { ...task, id: generateId() }],
  })),

  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    ),
  })),

  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((task) => task.id !== id),
  })),

  moveTask: (id, newStatus) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, status: newStatus } : task
    ),
  })),

  getFilteredTasks: () => {
    const { tasks, searchQuery, filterPriority } = get();
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
      return matchesSearch && matchesPriority;
    });
  },

  getTasksByStatus: (status) => {
    const filtered = get().getFilteredTasks();
    return filtered.filter((task) => task.status === status);
  },
}));
