import { defineStore } from 'pinia';
import api from '../utils/axios';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false
  }),
  
  getters: {
    cartCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: (state) => state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    cartItems: (state) => state.items
  },
  
  actions: {
    async fetchCart() {
      this.loading = true;
      try {
        const { data } = await api.get('/cart');
        this.items = data;
      } catch (error) {
        console.error('Fetch cart error:', error);
      } finally {
        this.loading = false;
      }
    },
    
    async addToCart(product, quantity = 1) {
      try {
        await api.post('/cart', {
          product_id: product.product_id,
          quantity
        });
        await this.fetchCart();
        return true;
      } catch (error) {
        console.error('Add to cart error:', error);
        throw error;
      }
    },
    
    async updateQuantity(cartId, quantity) {
      try {
        await api.put(`/cart/${cartId}`, { quantity });
        await this.fetchCart();
      } catch (error) {
        console.error('Update cart error:', error);
        throw error;
      }
    },
    
    async removeFromCart(cartId) {
      try {
        await api.delete(`/cart/${cartId}`);
        await this.fetchCart();
      } catch (error) {
        console.error('Remove from cart error:', error);
        throw error;
      }
    },
    
    async clearCart() {
      this.items = [];
    }
  }
});