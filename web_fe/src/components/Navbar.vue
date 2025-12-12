<template>
  <nav class="navbar">
    <div class="container-modern">
      <div class="navbar-content">
        <!-- Logo -->
        <router-link to="/" class="logo-link">
          <div class="logo-icon">
            <ShoppingBag class="w-6 h-6 text-white" />
          </div>
          <span class="logo-text">
            <span class="text-primary">Shop</span><span class="text-gray-900">VN</span>
          </span>
        </router-link>

        <!-- Desktop Menu -->
        <div class="desktop-menu">
          <router-link 
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path" 
            class="nav-link"
            active-class="nav-link-active"
          >
            {{ item.label }}
          </router-link>
        </div>

        <!-- Right Actions -->
        <div class="navbar-actions">
          <!-- Cart Button -->
          <router-link 
            v-if="authStore.isAuthenticated"
            to="/cart" 
            class="cart-button"
          >
            <ShoppingCart class="w-5 h-5" />
            <span 
              v-if="cartStore.cartCount > 0"
              class="cart-badge"
            >
              {{ cartStore.cartCount }}
            </span>
          </router-link>

          <!-- User Menu (Desktop) -->
          <div v-if="authStore.isAuthenticated" class="user-menu-wrapper">
            <button 
              @click="showUserMenu = !showUserMenu"
              class="user-button"
            >
              <div class="user-avatar">
                <User class="w-5 h-5 text-white" />
              </div>
              <span class="user-name">
                {{ authStore.user.full_name || authStore.user.username }}
              </span>
              <ChevronDown class="w-4 h-4 chevron" :class="{ 'rotate-180': showUserMenu }" />
            </button>

            <!-- Dropdown -->
            <transition name="dropdown">
              <div v-if="showUserMenu" class="dropdown-menu">
                <div class="dropdown-header">
                  <div class="dropdown-user-name">{{ authStore.user.full_name || authStore.user.username }}</div>
                  <div class="dropdown-user-email">{{ authStore.user.email }}</div>
                </div>

                <router-link 
                  v-if="authStore.isAdmin"
                  to="/admin" 
                  class="dropdown-item"
                  @click="showUserMenu = false"
                >
                  <LayoutDashboard class="w-4 h-4" />
                  Dashboard Admin
                </router-link>

                <router-link 
                  to="/profile" 
                  class="dropdown-item"
                  @click="showUserMenu = false"
                >
                  <User class="w-4 h-4" />
                  Thông tin cá nhân
                </router-link>

                <router-link 
                  to="/orders" 
                  class="dropdown-item"
                  @click="showUserMenu = false"
                >
                  <Package class="w-4 h-4" />
                  Đơn hàng của tôi
                </router-link>

                <div class="dropdown-divider"></div>

                <button 
                  @click="handleLogout"
                  class="dropdown-item dropdown-item-danger"
                >
                  <LogOut class="w-4 h-4" />
                  Đăng xuất
                </button>
              </div>
            </transition>
          </div>

          <!-- Login/Register (Desktop) -->
          <div v-else class="auth-buttons">
            <router-link to="/login" class="btn btn-secondary btn-sm">
              Đăng nhập
            </router-link>
            <router-link to="/register" class="btn btn-primary btn-sm">
              Đăng ký
            </router-link>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            @click="showMobileMenu = !showMobileMenu"
            class="mobile-menu-button"
          >
            <Menu v-if="!showMobileMenu" class="w-6 h-6" />
            <X v-else class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="mobile-menu">
      <div v-if="showMobileMenu" class="mobile-menu">
        <div class="mobile-menu-content">
          <!-- Menu Items -->
          <router-link 
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path" 
            class="mobile-nav-link"
            active-class="mobile-nav-link-active"
            @click="showMobileMenu = false"
          >
            <component :is="item.icon" class="w-5 h-5" />
            {{ item.label }}
          </router-link>

          <div class="mobile-divider"></div>

          <!-- User Actions -->
          <div v-if="authStore.isAuthenticated" class="mobile-user-section">
            <router-link 
              v-if="authStore.isAdmin"
              to="/admin" 
              class="mobile-nav-link"
              @click="showMobileMenu = false"
            >
              <LayoutDashboard class="w-5 h-5" />
              Dashboard Admin
            </router-link>

            <router-link 
              to="/profile" 
              class="mobile-nav-link"
              @click="showMobileMenu = false"
            >
              <User class="w-5 h-5" />
              Thông tin cá nhân
            </router-link>

            <router-link 
              to="/orders" 
              class="mobile-nav-link"
              @click="showMobileMenu = false"
            >
              <Package class="w-5 h-5" />
              Đơn hàng
            </router-link>

            <button 
              @click="handleLogout"
              class="mobile-nav-link mobile-nav-link-danger"
            >
              <LogOut class="w-5 h-5" />
              Đăng xuất
            </button>
          </div>

          <div v-else class="mobile-auth-buttons">
            <router-link 
              to="/login" 
              class="btn btn-secondary"
              @click="showMobileMenu = false"
            >
              Đăng nhập
            </router-link>
            <router-link 
              to="/register" 
              class="btn btn-primary"
              @click="showMobileMenu = false"
            >
              Đăng ký
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { 
  ShoppingBag, ShoppingCart, User, LogOut, Package, 
  Menu, X, ChevronDown, Home, Grid, Info, MapPin, LayoutDashboard
} from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const showUserMenu = ref(false);
const showMobileMenu = ref(false);

const menuItems = [
  { path: '/', label: 'Trang chủ', icon: Home },
  { path: '/products', label: 'Sản phẩm', icon: Grid },
  { path: '/about', label: 'Giới thiệu', icon: Info },
  { path: '/store-location', label: 'Cửa hàng', icon: MapPin }
];

const handleLogout = () => {
  authStore.logout();
  showUserMenu.value = false;
  showMobileMenu.value = false;
  router.push('/');
};
</script>

<style scoped>
/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: white;
  border-bottom: 1px solid var(--color-gray-200);
  box-shadow: var(--shadow-sm);
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
}

/* Logo */
.logo-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: transform var(--transition-base);
}

.logo-link:hover {
  transform: scale(1.02);
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: var(--color-primary);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 800;
}

/* Desktop Menu */
.desktop-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-lg);
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-gray-700);
  text-decoration: none;
  transition: all var(--transition-base);
}

.nav-link:hover {
  background: var(--color-gray-50);
  color: var(--color-primary);
}

.nav-link-active {
  background: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-md);
}

/* Navbar Actions */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* Cart Button */
.cart-button {
  position: relative;
  padding: 0.75rem;
  border-radius: var(--radius-lg);
  background: var(--color-gray-50);
  color: var(--color-gray-700);
  transition: all var(--transition-base);
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-button:hover {
  background: var(--color-gray-100);
  color: var(--color-primary);
}

.cart-badge {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 20px;
  height: 20px;
  background: var(--color-error);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

/* User Menu */
.user-menu-wrapper {
  position: relative;
}

.user-button {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  background: var(--color-gray-50);
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-base);
  font-family: inherit;
}

.user-button:hover {
  background: var(--color-gray-100);
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: var(--color-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.user-name {
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--color-gray-900);
}

.chevron {
  color: var(--color-gray-600);
  transition: transform var(--transition-base);
}

/* Dropdown Menu */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.75rem);
  right: 0;
  min-width: 240px;
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: 0.5rem;
  z-index: 50;
}

.dropdown-header {
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-gray-200);
  margin-bottom: 0.5rem;
}

.dropdown-user-name {
  font-weight: 700;
  color: var(--color-gray-900);
  font-size: 0.9375rem;
  margin-bottom: 0.25rem;
}

.dropdown-user-email {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
  font-family: inherit;
}

.dropdown-item:hover {
  background: var(--color-gray-50);
}

.dropdown-item-danger {
  color: var(--color-error);
}

.dropdown-item-danger:hover {
  background: #FEE2E2;
}

.dropdown-divider {
  height: 1px;
  background: var(--color-gray-200);
  margin: 0.5rem 0;
}

/* Dropdown Transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Auth Buttons */
.auth-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-sm {
  padding: 0.625rem 1.25rem;
  font-size: 0.875rem;
}

/* Mobile Menu Button */
.mobile-menu-button {
  display: none;
  padding: 0.75rem;
  background: none;
  border: none;
  color: var(--color-gray-700);
  cursor: pointer;
  border-radius: var(--radius-lg);
  transition: background var(--transition-base);
}

.mobile-menu-button:hover {
  background: var(--color-gray-50);
}

/* Mobile Menu */
.mobile-menu {
  border-top: 1px solid var(--color-gray-200);
  background: white;
}

.mobile-menu-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-radius: var(--radius-lg);
  font-weight: 600;
  color: var(--color-gray-700);
  text-decoration: none;
  transition: all var(--transition-base);
}

.mobile-nav-link:hover {
  background: var(--color-gray-50);
}

.mobile-nav-link-active {
  background: var(--color-primary);
  color: white;
}

.mobile-nav-link-danger {
  color: var(--color-error);
  width: 100%;
  background: none;
  border: none;
  font-family: inherit;
  font-size: inherit;
  cursor: pointer;
}

.mobile-nav-link-danger:hover {
  background: #FEE2E2;
}

.mobile-divider {
  height: 1px;
  background: var(--color-gray-200);
  margin: 0.5rem 0;
}

.mobile-user-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-auth-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-auth-buttons .btn {
  width: 100%;
  justify-content: center;
}

/* Mobile Menu Transition */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 1024px) {
  .desktop-menu {
    display: none;
  }
  
  .mobile-menu-button {
    display: flex;
  }
  
  .user-name {
    display: none;
  }
  
  .auth-buttons {
    display: none;
  }
}

@media (max-width: 640px) {
  .navbar-content {
    height: 70px;
  }
  
  .logo-icon {
    width: 40px;
    height: 40px;
  }
  
  .logo-text {
    font-size: 1.25rem;
  }
}
</style>