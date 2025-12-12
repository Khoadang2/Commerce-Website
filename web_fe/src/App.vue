<template>
  <div id="app">
    <Navbar v-if="!isAdminRoute" />
    <router-view />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { useCartStore } from './stores/cart';
import Navbar from './components/Navbar.vue';

const route = useRoute();
const authStore = useAuthStore();
const cartStore = useCartStore();

const isAdminRoute = computed(() => {
  return route.path.startsWith('/admin');
});

onMounted(() => {
  // Fetch cart khi user đã login
  if (authStore.isAuthenticated) {
    cartStore.fetchCart();
  }
});
</script>

<style>
#app {
  min-height: 100vh;
}
</style>