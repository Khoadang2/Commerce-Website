<template>
  <div class="products-page">
    <div class="container-modern">
      <!-- Page Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Sản phẩm</h1>
          <p class="page-description">
            Khám phá bộ sưu tập đa dạng của chúng tôi
          </p>
        </div>
        
        <div class="results-count">
          <span class="count-number">{{ products.length }}</span>
          <span class="count-text">sản phẩm</span>
        </div>
      </div>

      <!-- Filters Bar -->
      <div class="filters-bar">
        <div class="filters-left">
          <!-- Search -->
          <div class="search-box">
            <Search class="search-icon" />
            <input
              v-model="searchQuery"
              @input="handleSearch"
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              class="search-input"
            />
            <button 
              v-if="searchQuery"
              @click="searchQuery = ''; handleSearch()"
              class="search-clear"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          
          <!-- Category Filter -->
          <div class="filter-dropdown">
            <button
              @click="showCategoryDropdown = !showCategoryDropdown"
              class="filter-button"
            >
              <Layers class="w-4 h-4" />
              <span>{{ selectedCategory ? categories.find(c => c.category_id === selectedCategory)?.name : 'Danh mục' }}</span>
              <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': showCategoryDropdown }" />
            </button>
            
            <transition name="dropdown">
              <div v-if="showCategoryDropdown" class="dropdown-menu">
                <button
                  @click="selectCategory('')"
                  class="dropdown-item"
                  :class="{ 'active': !selectedCategory }"
                >
                  Tất cả danh mục
                </button>
                <button
                  v-for="cat in categories"
                  :key="cat.category_id"
                  @click="selectCategory(cat.category_id)"
                  class="dropdown-item"
                  :class="{ 'active': selectedCategory === cat.category_id }"
                >
                  {{ cat.name }}
                </button>
              </div>
            </transition>
          </div>
        </div>

        <div class="filters-right">
          <!-- Sort -->
          <select v-model="sortBy" @change="handleSort" class="sort-select">
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá: Thấp → Cao</option>
            <option value="price-desc">Giá: Cao → Thấp</option>
            <option value="popular">Phổ biến</option>
          </select>
          
          <!-- View Toggle -->
          <div class="view-toggle">
            <button 
              @click="showGridView = true"
              class="view-button"
              :class="{ 'active': showGridView }"
            >
              <LayoutGrid class="w-4 h-4" />
            </button>
            <button 
              @click="showGridView = false"
              class="view-button"
              :class="{ 'active': !showGridView }"
            >
              <List class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Active Filters -->
      <div v-if="selectedCategory || searchQuery" class="active-filters">
        <span class="filter-label">Đang lọc:</span>
        <button
          v-if="selectedCategory"
          @click="selectCategory('')"
          class="filter-tag"
        >
          {{ categories.find(c => c.category_id === selectedCategory)?.name }}
          <X class="w-3 h-3" />
        </button>
        <button
          v-if="searchQuery"
          @click="searchQuery = ''; handleSearch()"
          class="filter-tag"
        >
          "{{ searchQuery }}"
          <X class="w-3 h-3" />
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner-modern"></div>
        <p class="loading-text">Đang tải sản phẩm...</p>
      </div>

      <!-- Products Grid -->
      <div v-else-if="products.length > 0">
        <!-- Grid View -->
        <div v-if="showGridView" class="products-grid">
          <div 
            v-for="product in products" 
            :key="product.product_id"
            class="product-card-modern"
            @click="viewProduct(product.product_id)"
          >
            <div class="product-image-modern">
              <img 
                :src="product.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'" 
                :alt="product.name"
              />
              <div v-if="product.stock === 0" class="product-badge badge-error">
                Hết hàng
              </div>
              <div v-else-if="product.stock < 10" class="product-badge badge-warning">
                Còn {{ product.stock }} SP
              </div>
            </div>
            
            <div class="product-content-modern">
              <span class="product-category">{{ product.category_name }}</span>
              <h3 class="product-title">{{ product.name }}</h3>
              
              <p class="product-description">
                {{ product.description || 'Sản phẩm chất lượng cao' }}
              </p>
              
              <div class="product-rating">
                <div class="stars">
                  <Star class="star-filled" />
                  <Star class="star-filled" />
                  <Star class="star-filled" />
                  <Star class="star-filled" />
                  <Star class="star-empty" />
                </div>
                <span class="rating-text">(4.0)</span>
              </div>
              
              <div class="product-footer">
                <div class="product-price">{{ formatPrice(product.price) }}</div>
                <button 
                  @click.stop="addToCart(product)"
                  :disabled="product.stock === 0"
                  class="btn-icon"
                >
                  <ShoppingCart class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- List View -->
        <div v-else class="products-list">
          <div 
            v-for="product in products" 
            :key="product.product_id"
            class="product-list-item"
            @click="viewProduct(product.product_id)"
          >
            <div class="list-item-image">
              <img 
                :src="product.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop'" 
                :alt="product.name"
              />
            </div>
            
            <div class="list-item-content">
              <div class="list-item-header">
                <div>
                  <span class="product-category">{{ product.category_name }}</span>
                  <h3 class="product-title">{{ product.name }}</h3>
                </div>
                <div class="product-price">{{ formatPrice(product.price) }}</div>
              </div>
              
              <p class="product-description">
                {{ product.description || 'Sản phẩm chất lượng cao, giá tốt nhất thị trường' }}
              </p>
              
              <div class="list-item-footer">
                <div class="product-rating">
                  <div class="stars">
                    <Star class="star-filled" />
                    <Star class="star-filled" />
                    <Star class="star-filled" />
                    <Star class="star-filled" />
                    <Star class="star-empty" />
                  </div>
                  <span class="rating-text">(4.0)</span>
                </div>
                
                <div class="list-item-actions">
                  <span class="stock-info">
                    <Package class="w-4 h-4" />
                    {{ product.stock > 0 ? `Còn ${product.stock}` : 'Hết hàng' }}
                  </span>
                  <button 
                    @click.stop="addToCart(product)"
                    :disabled="product.stock === 0"
                    class="btn btn-primary btn-sm"
                  >
                    <ShoppingCart class="w-4 h-4" />
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-icon">
          <Package class="w-16 h-16" />
        </div>
        <h3 class="empty-title">Không tìm thấy sản phẩm</h3>
        <p class="empty-description">
          Thử thay đổi bộ lọc hoặc tìm kiếm khác
        </p>
        <button @click="clearFilters" class="btn btn-primary">
          <RotateCcw class="w-4 h-4" />
          Xóa bộ lọc
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Search, ShoppingCart, Package, Layers, ChevronDown, 
  X, LayoutGrid, List, Star, RotateCcw
} from 'lucide-vue-next';
import api from '../utils/axios';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const products = ref([]);
const categories = ref([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedCategory = ref('');
const sortBy = ref('newest');
const showCategoryDropdown = ref(false);
const showGridView = ref(true);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const fetchProducts = async () => {
  loading.value = true;
  try {
    const params = {
      limit: 12,
      ...(selectedCategory.value && { category_id: selectedCategory.value }),
      ...(searchQuery.value && { search: searchQuery.value })
    };
    
    const { data } = await api.get('/products', { params });
    products.value = data.products;
    
    if (sortBy.value === 'price-asc') {
      products.value.sort((a, b) => a.price - b.price);
    } else if (sortBy.value === 'price-desc') {
      products.value.sort((a, b) => b.price - a.price);
    }
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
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

const handleSearch = () => {
  fetchProducts();
};

const handleSort = () => {
  fetchProducts();
};

const selectCategory = (categoryId) => {
  selectedCategory.value = categoryId;
  showCategoryDropdown.value = false;
  fetchProducts();
};

const clearFilters = () => {
  searchQuery.value = '';
  selectedCategory.value = '';
  sortBy.value = 'newest';
  fetchProducts();
};

const viewProduct = (id) => {
  router.push(`/product/${id}`);
};

const addToCart = async (product) => {
  if (!authStore.isAuthenticated) {
    router.push('/login');
    return;
  }
  
  try {
    await cartStore.addToCart(product);
    alert('✅ Đã thêm vào giỏ hàng!');
  } catch (error) {
    alert('❌ Có lỗi xảy ra. Vui lòng thử lại!');
  }
};

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>

<style scoped>
.products-page {
  padding: 2rem 0 4rem;
  background: var(--color-gray-50);
  min-height: 100vh;
}

/* Page Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--color-gray-200);
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-gray-900);
  margin-bottom: 0.5rem;
}

.page-description {
  font-size: 1.125rem;
  color: var(--color-gray-600);
}

.results-count {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.count-number {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-primary);
}

.count-text {
  font-size: 1rem;
  color: var(--color-gray-600);
}

/* Filters Bar */
.filters-bar {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.filters-left {
  display: flex;
  gap: 0.75rem;
  flex: 1;
  max-width: 700px;
}

.filters-right {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

/* Search Box */
.search-box {
  position: relative;
  flex: 1;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: var(--color-gray-400);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.75rem 3rem 0.75rem 3rem;
  font-size: 0.9375rem;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  background: white;
  transition: all var(--transition-base);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
}

.search-clear {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  padding: 0.25rem;
  background: var(--color-gray-100);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.search-clear:hover {
  background: var(--color-gray-200);
}

/* Filter Dropdown */
.filter-dropdown {
  position: relative;
}

.filter-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: white;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all var(--transition-base);
  white-space: nowrap;
}

.filter-button:hover {
  border-color: var(--color-gray-300);
  background: var(--color-gray-50);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  min-width: 200px;
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 0.5rem;
  z-index: 10;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.dropdown-item:hover {
  background: var(--color-gray-50);
}

.dropdown-item.active {
  background: var(--color-primary-50);
  color: var(--color-primary);
  font-weight: 600;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Sort & View Toggle */
.sort-select {
  padding: 0.75rem 1rem;
  background: white;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all var(--transition-base);
}

.sort-select:focus {
  outline: none;
  border-color: var(--color-primary);
}

.view-toggle {
  display: flex;
  gap: 0.25rem;
  background: white;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  padding: 0.25rem;
}

.view-button {
  padding: 0.5rem;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-gray-500);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.view-button:hover {
  background: var(--color-gray-50);
  color: var(--color-gray-700);
}

.view-button.active {
  background: var(--color-primary);
  color: white;
}

/* Active Filters */
.active-filters {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: white;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-gray-200);
}

.filter-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-gray-700);
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.75rem;
  background: var(--color-primary-50);
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-tag:hover {
  background: var(--color-primary);
  color: white;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

/* Products List */
.products-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.product-list-item {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
  cursor: pointer;
}

.product-list-item:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
  border-color: var(--color-primary-light);
}

.list-item-image {
  width: 150px;
  height: 150px;
  flex-shrink: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-gray-100);
}

.list-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.list-item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.list-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.list-item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--color-gray-100);
}

.list-item-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stock-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

/* Product Description */
.product-description {
  font-size: 0.9375rem;
  color: var(--color-gray-600);
  line-height: 1.6;
  margin-bottom: 0.75rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Loading & Empty States */
.loading-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
}

.loading-text {
  margin-top: 1rem;
  color: var(--color-gray-600);
  font-weight: 600;
}

.empty-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gray-100);
  border-radius: var(--radius-xl);
  color: var(--color-gray-400);
  margin-bottom: 1.5rem;
}

.empty-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 0.5rem;
}

.empty-description {
  font-size: 1rem;
  color: var(--color-gray-600);
  margin-bottom: 1.5rem;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .filters-bar {
    flex-direction: column;
  }
  
  .filters-left,
  .filters-right {
    width: 100%;
  }
  
  .filters-left {
    flex-direction: column;
  }
  
  .filter-button,
  .sort-select {
    width: 100%;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .product-list-item {
    flex-direction: column;
  }
  
  .list-item-image {
    width: 100%;
    height: 200px;
  }
  
  .list-item-header {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .list-item-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .list-item-actions {
    flex-direction: column;
  }
  
  .btn-sm {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>