<template>
  <div class="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-primary-50 via-white to-cyan-50">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4">
          <ShoppingBag class="w-8 h-8 text-white" />
        </div>
        <h2 class="text-3xl font-bold text-gray-900">Đăng nhập</h2>
        <p class="text-gray-600 mt-2">Chào mừng bạn quay trở lại!</p>
      </div>

      <!-- Form -->
      <div class="card">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tên đăng nhập hoặc Email
            </label>
            <input
              v-model="form.username"
              type="text"
              required
              class="input-field"
              placeholder="Nhập tên đăng nhập hoặc email"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu
            </label>
            <input
              v-model="form.password"
              type="password"
              required
              class="input-field"
              placeholder="Nhập mật khẩu"
            />
          </div>

          <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-xl">
            <p class="text-sm text-red-600">{{ error }}</p>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full btn-primary"
          >
            <LogIn class="w-5 h-5 inline mr-2" />
            {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Chưa có tài khoản?
            <router-link to="/register" class="text-primary-600 font-semibold hover:text-primary-700">
              Đăng ký ngay
            </router-link>
          </p>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { ShoppingBag, LogIn } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  username: '',
  password: ''
});

const loading = ref(false);
const error = ref(null);

const handleLogin = async () => {
  loading.value = true;
  error.value = null;

  try {
    await authStore.login(form.value);
    
    // Redirect based on role
    if (authStore.isAdmin) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng nhập thất bại';
  } finally {
    loading.value = false;
  }
};
</script>