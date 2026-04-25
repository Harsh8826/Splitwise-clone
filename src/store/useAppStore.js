import { create } from 'zustand';

const useAppStore = create((set) => ({
  currentPage: 'dashboard',
  setCurrentPage: (page) => set({ currentPage: page }),
}));

export default useAppStore;