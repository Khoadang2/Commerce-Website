<template>
  <div class="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-primary-50 via-white to-cyan-50">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4">
          <UserPlus class="w-8 h-8 text-white" />
        </div>
        <h2 class="text-3xl font-bold text-gray-900">Đăng ký</h2>
        <p class="text-gray-600 mt-2">Tạo tài khoản mới để bắt đầu mua sắm</p>
      </div>

      <!-- Form -->
      <div class="card">
        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tên đăng nhập *
            </label>
            <input
              v-model="form.username"
              type="text"
              required
              class="input-field"
              placeholder="Chọn tên đăng nhập"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              v-model="form.email"
              type="email"
              required
              class="input-field"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu *
            </label>
            <input
              v-model="form.password"
              type="password"
              required
              class="input-field"
              placeholder="Tối thiểu 6 ký tự"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Họ và tên
            </label>
            <input
              v-model="form.full_name"
              type="text"
              class="input-field"
              placeholder="Nguyễn Văn A"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Số điện thoại
            </label>
            <input
              v-model="form.phone"
              type="tel"
              class="input-field"
              placeholder="0123456789"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ
            </label>
            <textarea
              v-model="form.address"
              class="input-field"
              rows="2"
              placeholder="Số nhà, đường, phường, quận, thành phố"
            ></textarea>
          </div>

          <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-xl">
            <p class="text-sm text-red-600">{{ error }}</p>
          </div>

          <div v-if="success" class="p-3 bg-green-50 border border-green-200 rounded-xl">
            <p class="text-sm text-green-600">{{ success }}</p>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full btn-primary"
          >
            <UserPlus class="w-5 h-5 inline mr-2" />
            {{ loading ? 'Đang đăng ký...' : 'Đăng ký' }}
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Đã có tài khoản?
            <router-link to="/login" class="text-primary-600 font-semibold hover:text-primary-700">
              Đăng nhập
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
import { UserPlus } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  username: '',
  email: '',
  password: '',
  full_name: '',
  phone: '',
  address: ''
});

const loading = ref(false);
const error = ref(null);
const success = ref(null);

const handleRegister = async () => {
  loading.value = true;
  error.value = null;
  success.value = null;

  try {
    await authStore.register(form.value);
    success.value = 'Đăng ký thành công! Đang chuyển đến trang đăng nhập...';
    
    setTimeout(() => {
      router.push('/login');
    }, 2000);
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng ký thất bại';
  } finally {
    loading.value = false;
  }
};
</script>