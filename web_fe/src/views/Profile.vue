<template>
  <div class="min-h-screen py-12 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Thông tin cá nhân</h1>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- Profile Card -->
        <div class="card text-center">
          <div class="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <User class="w-12 h-12 text-white" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-1">
            {{ authStore.user?.full_name || authStore.user?.username }}
          </h3>
          <p class="text-gray-600 mb-2">@{{ authStore.user?.username }}</p>
          <span :class="['badge', authStore.isAdmin ? 'badge-danger' : 'badge-success']">
            {{ authStore.isAdmin ? 'Quản trị viên' : 'Khách hàng' }}
          </span>
          
          <div class="mt-6 pt-6 border-t border-gray-200">
            <div class="text-sm text-gray-600 space-y-2">
              <p><strong>Ngày tham gia:</strong></p>
              <p>{{ formatDate(authStore.user?.created_at) }}</p>
            </div>
          </div>
        </div>

        <!-- Update Form -->
        <div class="lg:col-span-2 card">
          <h3 class="text-xl font-bold text-gray-900 mb-6">Cập nhật thông tin</h3>
          
          <form @submit.prevent="updateProfile" class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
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
                  Email
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  class="input-field"
                  placeholder="email@example.com"
                />
              </div>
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
                rows="3"
                class="input-field"
                placeholder="Số nhà, đường, phường, quận, thành phố"
              ></textarea>
            </div>

            <div v-if="message" :class="['p-3 rounded-xl border', messageType === 'success' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600']">
              <p class="text-sm">{{ message }}</p>
            </div>

            <button
              type="submit"
              :disabled="updating"
              class="w-full btn-primary"
            >
              <Save class="w-5 h-5 inline mr-2" />
              {{ updating ? 'Đang lưu...' : 'Lưu thay đổi' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Change Password Section -->
      <div class="card mt-6">
        <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
          <Lock class="w-5 h-5 mr-2 text-primary-600" />
          Đổi mật khẩu
        </h3>
        
        <form @submit.prevent="changePassword" class="space-y-4 max-w-xl">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu hiện tại
            </label>
            <input
              v-model="passwordForm.current_password"
              type="password"
              required
              class="input-field"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu mới
            </label>
            <input
              v-model="passwordForm.new_password"
              type="password"
              required
              minlength="6"
              class="input-field"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Xác nhận mật khẩu mới
            </label>
            <input
              v-model="passwordForm.confirm_password"
              type="password"
              required
              minlength="6"
              class="input-field"
            />
          </div>

          <div v-if="passwordMessage" :class="['p-3 rounded-xl border', passwordMessageType === 'success' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600']">
            <p class="text-sm">{{ passwordMessage }}</p>
          </div>

          <button
            type="submit"
            :disabled="changingPassword"
            class="btn-primary"
          >
            <Key class="w-5 h-5 inline mr-2" />
            {{ changingPassword ? 'Đang đổi...' : 'Đổi mật khẩu' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { User, Save, Lock, Key } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import api from '../utils/axios';

const authStore = useAuthStore();

const form = ref({
  full_name: '',
  email: '',
  phone: '',
  address: ''
});

const passwordForm = ref({
  current_password: '',
  new_password: '',
  confirm_password: ''
});

const updating = ref(false);
const changingPassword = ref(false);
const message = ref('');
const messageType = ref('');
const passwordMessage = ref('');
const passwordMessageType = ref('');

const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const loadUserData = () => {
  form.value = {
    full_name: authStore.user?.full_name || '',
    email: authStore.user?.email || '',
    phone: authStore.user?.phone || '',
    address: authStore.user?.address || ''
  };
};

const updateProfile = async () => {
  updating.value = true;
  message.value = '';
  
  try {
    const { data } = await api.put(`/users/${authStore.user.user_id}`, form.value);
    
    // Update local storage
    const updatedUser = { ...authStore.user, ...form.value };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    authStore.user = updatedUser;
    
    message.value = '✅ Cập nhật thông tin thành công!';
    messageType.value = 'success';
  } catch (error) {
    message.value = '❌ Có lỗi xảy ra. Vui lòng thử lại!';
    messageType.value = 'error';
  } finally {
    updating.value = false;
  }
};

const changePassword = async () => {
  if (passwordForm.value.new_password !== passwordForm.value.confirm_password) {
    passwordMessage.value = '❌ Mật khẩu xác nhận không khớp!';
    passwordMessageType.value = 'error';
    return;
  }

  changingPassword.value = true;
  passwordMessage.value = '';
  
  try {
    await api.put('/auth/change-password', {
      current_password: passwordForm.value.current_password,
      new_password: passwordForm.value.new_password
    });
    
    passwordMessage.value = '✅ Đổi mật khẩu thành công!';
    passwordMessageType.value = 'success';
    
    // Reset form
    passwordForm.value = {
      current_password: '',
      new_password: '',
      confirm_password: ''
    };
  } catch (error) {
    passwordMessage.value = error.response?.data?.message || '❌ Mật khẩu hiện tại không đúng!';
    passwordMessageType.value = 'error';
  } finally {
    changingPassword.value = false;
  }
};

onMounted(() => {
  loadUserData();
});
</script>