<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Quản lý danh mục</h1>
      <button @click="openCreateModal" class="btn-primary">
        <Plus class="w-5 h-5 inline mr-2" />
        Thêm danh mục
      </button>
    </div>

    <!-- Stats -->
    <div class="grid md:grid-cols-3 gap-6">
      <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-blue-100 text-sm mb-1">Tổng danh mục</p>
            <p class="text-3xl font-bold">{{ categories.length }}</p>
          </div>
          <Layers class="w-12 h-12 opacity-50" />
        </div>
      </div>

      <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-green-100 text-sm mb-1">Đang hoạt động</p>
            <p class="text-3xl font-bold">{{ activeCount }}</p>
          </div>
          <CheckCircle class="w-12 h-12 opacity-50" />
        </div>
      </div>

      <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-orange-100 text-sm mb-1">Tạm ngưng</p>
            <p class="text-3xl font-bold">{{ inactiveCount }}</p>
          </div>
          <XCircle class="w-12 h-12 opacity-50" />
        </div>
      </div>
    </div>

    <!-- Categories Grid -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="category in categories" 
        :key="category.category_id"
        class="card hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex-1">
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ category.name }}</h3>
            <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ category.description }}</p>
            <span :class="['badge', category.is_active ? 'badge-success' : 'badge-danger']">
              {{ category.is_active ? 'Hoạt động' : 'Tạm ngưng' }}
            </span>
          </div>
          <div class="flex gap-2">
            <button 
              @click="openEditModal(category)"
              class="p-2 hover:bg-blue-50 rounded-lg transition-colors"
              title="Sửa"
            >
              <Edit class="w-5 h-5 text-blue-600" />
            </button>
            <button 
              @click="deleteCategory(category.category_id)"
              class="p-2 hover:bg-red-50 rounded-lg transition-colors"
              title="Xóa"
            >
              <Trash2 class="w-5 h-5 text-red-600" />
            </button>
          </div>
        </div>

        <div class="pt-4 border-t border-gray-200">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600">Số sản phẩm:</span>
            <span class="font-bold text-primary-600">{{ category.product_count || 0 }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <div 
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="showModal = false"
    >
      <div class="bg-white rounded-2xl max-w-lg w-full">
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 class="text-2xl font-bold text-gray-900">
            {{ editingCategory ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới' }}
          </h2>
          <button @click="showModal = false" class="p-2 hover:bg-gray-100 rounded-lg">
            <X class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="saveCategory" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tên danh mục *
            </label>
            <input 
              v-model="form.name" 
              type="text" 
              required 
              class="input-field"
              placeholder="Ví dụ: Điện thoại, Laptop..." 
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Mô tả
            </label>
            <textarea 
              v-model="form.description" 
              rows="3" 
              class="input-field"
              placeholder="Mô tả về danh mục..."
            ></textarea>
          </div>

          <div class="flex items-center gap-2">
            <input 
              v-model="form.is_active" 
              type="checkbox" 
              class="w-5 h-5 text-primary-600 rounded" 
            />
            <label class="text-sm font-medium text-gray-700">
              Đang hoạt động
            </label>
          </div>

          <div class="flex gap-4 pt-4">
            <button 
              type="button" 
              @click="showModal = false" 
              class="flex-1 btn-secondary"
            >
              Hủy
            </button>
            <button 
              type="submit" 
              :disabled="saving" 
              class="flex-1 btn-primary"
            >
              {{ saving ? 'Đang lưu...' : 'Lưu' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Plus, Edit, Trash2, X, Layers, CheckCircle, XCircle } from 'lucide-vue-next';
import api from '../../utils/axios';

const categories = ref([]);
const showModal = ref(false);
const editingCategory = ref(null);
const saving = ref(false);

const form = ref({
  name: '',
  description: '',
  is_active: true
});

const activeCount = computed(() => 
  categories.value.filter(c => c.is_active).length
);

const inactiveCount = computed(() => 
  categories.value.filter(c => !c.is_active).length
);

const fetchCategories = async () => {
  try {
    const { data } = await api.get('/categories');
    categories.value = data;
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const openCreateModal = () => {
  editingCategory.value = null;
  form.value = {
    name: '',
    description: '',
    is_active: true
  };
  showModal.value = true;
};

const openEditModal = (category) => {
  editingCategory.value = category;
  form.value = {
    name: category.name,
    description: category.description,
    is_active: category.is_active
  };
  showModal.value = true;
};

const saveCategory = async () => {
  saving.value = true;
  try {
    if (editingCategory.value) {
      await api.put(`/categories/${editingCategory.value.category_id}`, form.value);
      alert('Cập nhật danh mục thành công!');
    } else {
      await api.post('/categories', form.value);
      alert('Thêm danh mục thành công!');
    }
    showModal.value = false;
    fetchCategories();
  } catch (error) {
    alert('Có lỗi xảy ra!');
  } finally {
    saving.value = false;
  }
};

const deleteCategory = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa danh mục này? Hành động này không thể hoàn tác!')) return;
  
  try {
    await api.delete(`/categories/${id}`);
    alert('Xóa danh mục thành công!');
    fetchCategories();
  } catch (error) {
    alert('Có lỗi xảy ra! Có thể danh mục đang có sản phẩm.');
  }
};

onMounted(() => {
  fetchCategories();
});
</script>