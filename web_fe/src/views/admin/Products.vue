<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Quản lý sản phẩm</h1>
      <button @click="openCreateModal" class="btn-primary">
        <Plus class="w-5 h-5 inline mr-2" />
        Thêm sản phẩm
      </button>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="flex gap-4">
        <input
          v-model="searchQuery"
          @input="fetchProducts"
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          class="input-field flex-1"
        />
        <select v-model="filterCategory" @change="fetchProducts" class="input-field w-48">
          <option value="">Tất cả danh mục</option>
          <option v-for="cat in categories" :key="cat.category_id" :value="cat.category_id">
            {{ cat.name }}
          </option>
        </select>
      </div>
    </div>

    <!-- Products Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Sản phẩm</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Danh mục</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Giá</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tồn kho</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Trạng thái</th>
              <th class="px-6 py-4 text-right text-sm font-semibold text-gray-900">Hành động</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="product in products" :key="product.product_id" class="hover:bg-gray-50">
              <td class="px-6 py-4">
                <div class="flex items-center gap-4">
                  <img 
                    :src="product.image_url || 'https://via.placeholder.com/80'" 
                    :alt="product.name"
                    class="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <p class="font-semibold text-gray-900">{{ product.name }}</p>
                    <p class="text-sm text-gray-600 line-clamp-1">{{ product.description }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="badge badge-info">{{ product.category_name }}</span>
              </td>
              <td class="px-6 py-4 font-semibold text-primary-600">
                {{ formatPrice(product.price) }}
              </td>
              <td class="px-6 py-4">
                <span :class="product.stock < 20 ? 'text-red-600 font-bold' : 'text-gray-900'">
                  {{ product.stock }}
                </span>
              </td>
              <td class="px-6 py-4">
                <span :class="['badge', product.is_active ? 'badge-success' : 'badge-danger']">
                  {{ product.is_active ? 'Đang bán' : 'Ngừng bán' }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex justify-end gap-2">
                  <button 
                    @click="openEditModal(product)"
                    class="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Sửa"
                  >
                    <Edit class="w-5 h-5 text-blue-600" />
                  </button>
                  <button 
                    @click="deleteProduct(product.product_id)"
                    class="p-2 hover:bg-red-50 rounded-lg transition-colors"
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

    <!-- Create/Edit Modal -->
    <div 
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="showModal = false"
    >
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-gray-900">
            {{ editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới' }}
          </h2>
          <button @click="showModal = false" class="p-2 hover:bg-gray-100 rounded-lg">
            <X class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="saveProduct" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tên sản phẩm *</label>
            <input v-model="form.name" type="text" required class="input-field" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Danh mục *</label>
            <select v-model="form.category_id" required class="input-field">
              <option value="">Chọn danh mục</option>
              <option v-for="cat in categories" :key="cat.category_id" :value="cat.category_id">
                {{ cat.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
            <textarea v-model="form.description" rows="3" class="input-field"></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Giá *</label>
              <input v-model.number="form.price" type="number" required class="input-field" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Tồn kho *</label>
              <input v-model.number="form.stock" type="number" required class="input-field" />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">URL hình ảnh</label>
            <input v-model="form.image_url" type="url" class="input-field" />
          </div>

          <div class="flex items-center gap-2">
            <input v-model="form.is_active" type="checkbox" class="w-5 h-5 text-primary-600" />
            <label class="text-sm font-medium text-gray-700">Đang bán</label>
          </div>

          <div class="flex gap-4 pt-4">
            <button type="button" @click="showModal = false" class="flex-1 btn-secondary">
              Hủy
            </button>
            <button type="submit" :disabled="saving" class="flex-1 btn-primary">
              {{ saving ? 'Đang lưu...' : 'Lưu' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Plus, Edit, Trash2, X } from 'lucide-vue-next';
import api from '../../utils/axios';

const products = ref([]);
const categories = ref([]);
const searchQuery = ref('');
const filterCategory = ref('');
const showModal = ref(false);
const editingProduct = ref(null);
const saving = ref(false);

const form = ref({
  name: '',
  category_id: '',
  description: '',
  price: 0,
  stock: 0,
  image_url: '',
  is_active: true
});

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const fetchProducts = async () => {
  try {
    const params = {
      ...(searchQuery.value && { search: searchQuery.value }),
      ...(filterCategory.value && { category_id: filterCategory.value }),
      limit: 100
    };
    const { data } = await api.get('/products', { params });
    products.value = data.products;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

const fetchCategories = async () => {
  try {
    const { data } = await api.get('/categories');
    categories.value = data;
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const openCreateModal = () => {
  editingProduct.value = null;
  form.value = {
    name: '',
    category_id: '',
    description: '',
    price: 0,
    stock: 0,
    image_url: '',
    is_active: true
  };
  showModal.value = true;
};

const openEditModal = (product) => {
  editingProduct.value = product;
  form.value = {
    name: product.name,
    category_id: product.category_id,
    description: product.description,
    price: product.price,
    stock: product.stock,
    image_url: product.image_url,
    is_active: product.is_active
  };
  showModal.value = true;
};

const saveProduct = async () => {
  saving.value = true;
  try {
    if (editingProduct.value) {
      await api.put(`/products/${editingProduct.value.product_id}`, form.value);
      alert('Cập nhật sản phẩm thành công!');
    } else {
      await api.post('/products', form.value);
      alert('Thêm sản phẩm thành công!');
    }
    showModal.value = false;
    fetchProducts();
  } catch (error) {
    alert('Có lỗi xảy ra!');
  } finally {
    saving.value = false;
  }
};

const deleteProduct = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;
  
  try {
    await api.delete(`/products/${id}`);
    alert('Xóa sản phẩm thành công!');
    fetchProducts();
  } catch (error) {
    alert('Có lỗi xảy ra!');
  }
};

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>