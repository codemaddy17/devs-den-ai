import { create } from 'zustand';

export const useThemeStore = create((set) => ({
  mode: 'dark',
  accentColor: '#22c55e',
  toggleMode: () => set((state) => ({ mode: state.mode === 'dark' ? 'light' : 'dark' })),
  setAccentColor: (color) => set({ accentColor: color }),
}));
