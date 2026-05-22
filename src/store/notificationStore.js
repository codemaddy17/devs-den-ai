import { create } from 'zustand';
import { mockNotifications } from '../constants/mockData';

export const useNotificationStore = create((set, get) => ({
  notifications: mockNotifications,
  isOpen: false,

  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  close: () => set({ isOpen: false }),

  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    ),
  })),

  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
  })),

  getUnreadCount: () => get().notifications.filter((n) => !n.read).length,
}));
