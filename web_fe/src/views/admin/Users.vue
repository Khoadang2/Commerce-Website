<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Quản lý người dùng</h1>
      <div class="flex items-center gap-2">
        <span class="text-gray-600">Tổng: <strong>{{ users.length }}</strong> người dùng</span>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid md:grid-cols-3 gap-6">
      <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-blue-100 text-sm mb-1">Tổng người dùng</p>
            <p class="text-3xl font-bold">{{ users.length }}</p>
          </div>
          <Users class="w-12 h-12 opacity-50" />
        </div>
      </div>

      <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-green-100 text-sm mb-1">Khách hàng</p>
            <p class="text-3xl font-bold">{{ users.filter(u => u.role === 'user').length }}</p>
          </div>
          <UserCheck class="w-12 h-12 opacity-50" />
        </div>
      </div>

      <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-purple-100 text-sm mb-1">Admin</p>
            <p class="text-3xl font-bold">{{ users.filter(u => u.role === 'admin').length }}</p>
          </div>
          <Shield class="w-12 h-12 opacity-50" />
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Người dùng</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Số điện thoại</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Quyền</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ngày tạo</th>
              <th class="px-6 py-4 text-right text-sm font-semibold text-gray-900">Hành động</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="user in users" :key="user.user_id" class="hover:bg-gray-50">
              <td class="px-6 py-4 font-mono text-sm text-gray-900">
                #{{ user.user_id }}
              </td>
              <td class="px-6 py-4">
                <div>
                  <p class="font-semibold text-gray-900">{{ user.full_name || user.username }}</p>
                  <p class="text-sm text-gray-600">@{{ user.username }}</p>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">
                {{ user.email }}
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">
                {{ user.phone || '-' }}
              </td>
              <td class="px-6 py-4">
                <span :class="['badge', user.role === 'admin' ? 'badge-danger' : 'badge-success']">
                  {{ user.role === 'admin' ? 'Admin' : 'Khách hàng' }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">
                {{ formatDate(user.created_at) }}
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex justify-end gap-2">
                  <button 
                    @click="viewUser(user)"
                    class="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Xem chi tiết"
                  >
                    <Eye class="w-5 h-5 text-blue-600" />
                  </button>
                  <button 
                    @click="toggleRole(user)"
                    class="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
                    title="Đổi quyền"
                  >
                    <UserCog class="w-5 h-5 text-yellow-600" />
                  </button>
                  <button 
                    @click="deleteUser(user.user_id)"
                    :disabled="user.role === 'admin'"
                    class="p-2 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Xóa"
                  >
                    <Trash2 class="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- User Detail Modal -->
    <div 
      v-if="showDetailModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="showDetailModal = false"
    >
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-gray-900">
            Thông tin người dùng
          </h2>
          <button @click="showDetailModal = false" class="p-2 hover:bg-gray-100 rounded-lg">
            <X class="w-6 h-6" />
          </button>
        </div>

        <div v-if="selectedUser" class="p-6 space-y-6">
          <!-- Avatar & Name -->
          <div class="text-center">
            <div class="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User class="w-12 h-12 text-white" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-1">
              {{ selectedUser.full_name || selectedUser.username }}
            </h3>
            <p class="text-gray-600">@{{ selectedUser.username }}</p>
            <span :class="['badge mt-2', selectedUser.role === 'admin' ? 'badge-danger' : 'badge-success']">
              {{ selectedUser.role === 'admin' ? 'Admin' : 'Khách hàng' }}
            </span>
          </div>

          <!-- Info Grid -->
          <div class="grid md:grid-cols-2 gap-4">
            <div class="card bg-gray-50">
              <p class="text-sm text-gray-600 mb-1">Email</p>
              <p class="font-semibold text-gray-900">{{ selectedUser.email }}</p>
            </div>

            <div class="card bg-gray-50">
              <p class="text-sm text-gray-600 mb-1">Số điện thoại</p>
              <p class="font-semibold text-gray-900">{{ selectedUser.phone || '-' }}</p>
            </div>

            <div class="card bg-gray-50 md:col-span-2">
              <p class="text-sm text-gray-600 mb-1">Địa chỉ</p>
              <p class="font-semibold text-gray-900">{{ selectedUser.address || '-' }}</p>
            </div>

            <div class="card bg-gray-50">
              <p class="text-sm text-gray-600 mb-1">Ngày đăng ký</p>
              <p class="font-semibold text-gray-900">{{ formatDate(selectedUser.created_at) }}</p>
            </div>

            <div class="card bg-gray-50">
              <p class="text-sm text-gray-600 mb-1">Cập nhật lần cuối</p>
              <p class="font-semibold text-gray-900">{{ formatDate(selectedUser.updated_at) }}</p>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-4">
            <button 
              @click="toggleRole(selectedUser)"
              class="flex-1 btn-secondary"
            >
              <UserCog class="w-4 h-4 inline mr-2" />
              Đổi quyền
            </button>
            <button 
              @click="deleteUser(selectedUser.user_id); showDetailModal = false"
              :disabled="selectedUser.role === 'admin'"
              class="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium disabled:opacity-50"
            >
              <Trash2 class="w-4 h-4 inline mr-2" />
              Xóa người dùng
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Users, UserCheck, Shield, Eye, UserCog, Trash2, User, X } from 'lucide-vue-next';
import api from '../../utils/axios';

const users = ref([]);
const selectedUser = ref(null);
const showDetailModal = ref(false);

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('vi-VN');
};

const fetchUsers = async () => {
  try {
    const { data } = await api.get('/users');
    users.value = data;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
};

const viewUser = (user) => {
  selectedUser.value = user;
  showDetailModal.value = true;
};

const toggleRole = async (user) => {
  const newRole = user.role === 'admin' ? 'user' : 'admin';
  
  if (!confirm(`Bạn có chắc muốn đổi quyền của ${user.username} thành ${newRole}?`)) return;
  
  try {
    await api.patch(`/users/${user.user_id}/role`, { role: newRole });
    alert('Cập nhật quyền thành công!');
    fetchUsers();
    showDetailModal.value = false;
  } catch (error) {
    alert('Có lỗi xảy ra!');
  }
};

const deleteUser = async (userId) => {
  if (!confirm('Bạn có chắc muốn xóa người dùng này? Hành động này không thể hoàn tác!')) return;
  
  try {
    await api.delete(`/users/${userId}`);
    alert('Xóa người dùng thành công!');
    fetchUsers();
  } catch (error) {
    alert('Có lỗi xảy ra!');
  }
};

onMounted(() => {
  fetchUsers();
});
</script>