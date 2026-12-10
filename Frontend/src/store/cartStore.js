import { create } from 'zustand';
import api from '../api/axios';
import useAuthStore from './authStore';
import useUIStore from './uiStore'; // 👈 IMPORT ANG MODAL STORE

const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,

  fetchCart: async () => {
    const { token } = useAuthStore.getState();
    if (!token) return;
    set({ loading: true });
    try {
      const { data } = await api.get('/cart', { headers: { Authorization: `Bearer ${token}` } });
      set({ cart: data, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    const { token } = useAuthStore.getState();
    const { showModal } = useUIStore.getState(); // 👈 KUNIN ANG MODAL FUNCTION

    if (!token) {
      // IMBES NA ALERT, GAMITIN ANG MODAL
      return showModal('Login Required', 'Please login first to add items to your cart.', 'info');
    }
    
    try {
      await api.post('/cart', { productId, quantity }, { headers: { Authorization: `Bearer ${token}` } });
      get().fetchCart();
      // Success Modal
      showModal('Added to Cart!', 'Your item has been successfully added to the cart.', 'success');
    } catch (error) {
      showModal('Error', error.response?.data?.message || 'Error adding to cart', 'error');
    }
  },

  updateQuantity: async (productId, quantity) => {
    const { token } = useAuthStore.getState();
    try {
      await api.put('/cart/update', { productId, quantity }, { headers: { Authorization: `Bearer ${token}` } });
      get().fetchCart();
    } catch (error) {
      console.error(error);
    }
  },

  removeFromCart: async (productId) => {
    const { token } = useAuthStore.getState();
    try {
      await api.delete(`/cart/${productId}`, { headers: { Authorization: `Bearer ${token}` } });
      get().fetchCart();
    } catch (error) {
      console.error(error);
    }
  }
}));

export default useCartStore;