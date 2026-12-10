import { create } from 'zustand';

const useUIStore = create((set) => ({
  isOpen: false,
  title: '',
  message: '',
  type: 'info', // 'info', 'success', 'error'
  
  showModal: (title, message, type = 'info') => set({ isOpen: true, title, message, type }),
  closeModal: () => set({ isOpen: false }),
}));

export default useUIStore;