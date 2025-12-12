<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    <!-- Sidebar -->
    <aside class="fixed top-0 left-0 z-40 w-64 h-screen bg-white border-r border-gray-200 shadow-lg">
      <div class="h-full px-3 py-4 overflow-y-auto">
        <!-- Logo -->
        <div class="flex items-center mb-8 px-4">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <LayoutDashboard class="w-6 h-6 text-white" />
          </div>
          <span class="ml-3 text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
            Admin Panel
          </span>
        </div>

        <!-- Menu -->
        <ul class="space-y-2">
          <li>
            <router-link
              to="/admin"
              class="flex items-center p-3 text-gray-700 rounded-xl hover:bg-primary-50 transition-colors group"
              :class="{ 'bg-primary-50 text-primary-600': $route.path === '/admin' }"
            >
              <LayoutDashboard class="w-5 h-5" />
              <span class="ml-3 font-medium">Dashboard</span>
            </router-link>
          </li>
          <li>
            <router-link
              to="/admin/products"
              class="flex items-center p-3 text-gray-700 rounded-xl hover:bg-primary-50 transition-colors group"
              :class="{ 'bg-primary-50 text-primary-600': $route.path === '/admin/products' }"
            >
              <Package class="w-5 h-5" />
              <span class="ml-3 font-medium">Sản phẩm</span>
            </router-link>
          </li>
          <li>
            <router-link
              to="/admin/orders"
              class="flex items-center p-3 text-gray-700 rounded-xl hover:bg-primary-50 transition-colors group"
              :class="{ 'bg-primary-50 text-primary-600': $route.path === '/admin/orders' }"
            >
              <ShoppingBag class="w-5 h-5" />
              <span class="ml-3 font-medium">Đơn hàng</span>
            </router-link>
          </li>
          <li>
            <router-link
              to="/admin/users"
              class="flex items-center p-3 text-gray-700 rounded-xl hover:bg-primary-50 transition-colors group"
              :class="{ 'bg-primary-50 text-primary-600': $route.path === '/admin/users' }"
            >
              <Users class="w-5 h-5" />
              <span class="ml-3 font-medium">Người dùng</span>
            </router-link>
          </li>
        </ul>

        <!-- Back to Store -->
        <div class="absolute bottom-4 left-3 right-3">
          <router-link
            to="/"
            class="flex items-center p-3 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft class="w-5 h-5" />
            <span class="ml-3 font-medium">Về trang chủ</span>
          </router-link>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="ml-64 p-8">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { 
  LayoutDashboard, Package, ShoppingBag, 
  Users, ArrowLeft 
} from 'lucide-vue-next';
</script>