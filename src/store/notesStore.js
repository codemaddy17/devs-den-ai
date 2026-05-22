import { create } from 'zustand';
import { initialNotes } from '../constants/mockData';
import { generateId } from '../utils/helpers';

export const useNotesStore = create((set, get) => ({
  notes: initialNotes,
  activeNoteId: null,
  activeFolder: 'All Notes',
  searchQuery: '',

  setActiveNote: (id) => set({ activeNoteId: id }),
  setActiveFolder: (folder) => set({ activeFolder: folder }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  addNote: (note) => {
    const newNote = {
      ...note,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false,
    };
    set((state) => ({
      notes: [newNote, ...state.notes],
      activeNoteId: newNote.id,
    }));
  },

  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map((note) =>
      note.id === id ? { ...note, ...updates, updatedAt: new Date().toISOString() } : note
    ),
  })),

  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter((note) => note.id !== id),
    activeNoteId: state.activeNoteId === id ? null : state.activeNoteId,
  })),

  togglePin: (id) => set((state) => ({
    notes: state.notes.map((note) =>
      note.id === id ? { ...note, isPinned: !note.isPinned } : note
    ),
  })),

  getFilteredNotes: () => {
    const { notes, activeFolder, searchQuery } = get();
    return notes
      .filter((note) => {
        const matchesFolder = activeFolder === 'All Notes' || note.folder === activeFolder;
        const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFolder && matchesSearch;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });
  },

  getActiveNote: () => {
    const { notes, activeNoteId } = get();
    return notes.find((note) => note.id === activeNoteId) || null;
  },
}));
