import { create } from 'zustand';
import { format } from 'date-fns';
import { 
  getHabits, saveHabit, deleteHabitDB, 
  getCompletions, saveCompletion, deleteCompletionDB 
} from '../db/database';

const useStore = create((set, get) => ({
  habits: [],
  completions: {}, // { 'YYYY-MM-DD': { habitId: true } }
  settings: {
    userName: '',
    geminiApiKey: '',
    theme: 'warm-obsidian',
    notificationsEnabled: false,
  },
  ui: {
    activeView: 'dashboard',
    showModal: false,
    editingHabit: null,
    toasts: [],
  },

  // Init Data from DB
  initData: async () => {
    const habitsList = await getHabits();
    const completionsList = await getCompletions();
    
    const compsObj = {};
    completionsList.forEach(c => {
      if (!compsObj[c.date]) compsObj[c.date] = {};
      compsObj[c.date][c.habitId] = true;
    });

    const storedSettings = localStorage.getItem('momentum_settings');

    set((state) => ({
      habits: habitsList,
      completions: compsObj,
      settings: storedSettings ? JSON.parse(storedSettings) : state.settings
    }));
  },

  // Actions
  addHabit: async (habit) => {
    await saveHabit(habit);
    set((state) => ({ habits: [...state.habits, habit] }));
  },
  editHabit: async (habit) => {
    await saveHabit(habit);
    set((state) => ({
      habits: state.habits.map((h) => (h.id === habit.id ? habit : h))
    }));
  },
  deleteHabit: async (id) => {
    await deleteHabitDB(id);
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== id)
    }));
  },
  
  toggleCompletion: async (habitId, date) => {
    const { completions } = get();
    const isCompleted = completions[date]?.[habitId];
    const completionId = `${habitId}_${date}`;

    if (isCompleted) {
      await deleteCompletionDB(completionId);
      set((state) => {
        const newComps = { ...state.completions };
        delete newComps[date][habitId];
        return { completions: newComps };
      });
    } else {
      await saveCompletion({ id: completionId, habitId, date });
      set((state) => {
        const newComps = { ...state.completions };
        if (!newComps[date]) newComps[date] = {};
        newComps[date][habitId] = true;
        return { completions: newComps };
      });
    }
  },

  updateSettings: (newSettings) => {
    set((state) => {
      const merged = { ...state.settings, ...newSettings };
      localStorage.setItem('momentum_settings', JSON.stringify(merged));
      return { settings: merged };
    });
  },

  setActiveView: (view) => set((state) => ({ ui: { ...state.ui, activeView: view } })),
  openModal: (habit = null) => set((state) => ({ ui: { ...state.ui, showModal: true, editingHabit: habit } })),
  closeModal: () => set((state) => ({ ui: { ...state.ui, showModal: false, editingHabit: null } })),
  
  addToast: (toast) => {
    const id = Date.now();
    set((state) => ({ ui: { ...state.ui, toasts: [...state.ui.toasts, { ...toast, id }] } }));
    setTimeout(() => get().removeToast(id), 3000);
  },
  removeToast: (id) => set((state) => ({ ui: { ...state.ui, toasts: state.ui.toasts.filter(t => t.id !== id) } }))
}));

export default useStore;
