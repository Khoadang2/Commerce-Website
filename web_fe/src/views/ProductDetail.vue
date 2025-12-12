<template>
  <div class="min-h-screen py-12 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="flex items-center space-x-2 text-sm text-gray-600 mb-8">
        <router-link to="/" class="hover:text-primary-600">Trang chủ</router-link>
        <ChevronRight class="w-4 h-4" />
        <router-link to="/products" class="hover:text-primary-600">Sản phẩm</router-link>
        <ChevronRight class="w-4 h-4" />
        <span class="text-gray-900 font-medium">{{ product?.name }}</span>
      </nav>

      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-20">
        <div class="loading-spinner"></div>
      </div>

      <!-- Product Detail -->
      <div v-else-if="product" class="grid md:grid-cols-2 gap-12">
        <!-- Product Images -->
        <div class="space-y-4">
          <div class="card overflow-hidden">
            <img 
              :src="product.image_url || 'https://via.placeholder.com/600'" 
              :alt="product.name"
              class="w-full h-96 object-cover"
            />
          </div>
          
          <!-- AI Recommendation Badge -->
          <div class="card bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
            <div class="flex items-center gap-3">
              <div class="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-xl">
                <Sparkles class="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 class="font-bold text-gray-900">AI Gợi ý</h4>
                <p class="text-sm text-gray-600">Sản phẩm phù hợp với sở thích của bạn</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="space-y-6">
          <div>
            <span class="badge badge-info mb-3">{{ product.category_name }}</span>
            <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ product.name }}</h1>
            
            <div class="flex items-center gap-4 mb-6">
              <div class="flex items-center text-yellow-500">
                <Star class="w-5 h-5 fill-current" />
                <Star class="w-5 h-5 fill-current" />
                <Star class="w-5 h-5 fill-current" />
                <Star class="w-5 h-5 fill-current" />
                <Star class="w-5 h-5" />
                <span class="ml-2 text-gray-600 text-sm">(4.0 / 128 đánh giá)</span>
              </div>
            </div>

            <div class="flex items-baseline gap-4 mb-6">
              <span class="text-5xl font-bold text-primary-600">
                {{ formatPrice(product.price) }}
              </span>
              <span class="text-2xl text-gray-400 line-through">
                {{ formatPrice(product.price * 1.2) }}
              </span>
              <span class="badge badge-danger text-lg">-20%</span>
            </div>

            <div class="flex items-center gap-4 mb-6">
              <div class="flex items-center gap-2">
                <Package class="w-5 h-5 text-gray-600" />
                <span class="text-gray-700">
                  {{ product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng' }}
                </span>
              </div>
              <div v-if="product.stock < 20 && product.stock > 0" class="flex items-center gap-2 text-red-600">
                <AlertTriangle class="w-5 h-5" />
                <span class="font-medium">Sắp hết hàng!</span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="card bg-gray-50">
            <h3 class="text-lg font-bold text-gray-900 mb-3">Mô tả sản phẩm</h3>
            <p class="text-gray-700 leading-relaxed">{{ product.description }}</p>
          </div>

          <!-- Features -->
          <div class="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Ưu điểm nổi bật</h3>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-green-600 mt-0.5" />
                <span class="text-gray-700">Chính hãng 100%, bảo hành 12 tháng</span>
              </li>
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-green-600 mt-0.5" />
                <span class="text-gray-700">Giao hàng nhanh 2-4 giờ nội thành</span>
              </li>
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-green-600 mt-0.5" />
                <span class="text-gray-700">Đổi trả trong 7 ngày nếu có lỗi</span>
              </li>
              <li class="flex items-start gap-3">
                <CheckCircle class="w-5 h-5 text-green-600 mt-0.5" />
                <span class="text-gray-700">Hỗ trợ trả góp 0% lãi suất</span>
              </li>
            </ul>
          </div>

          <!-- Quantity & Actions -->
          <div class="card">
            <div class="flex items-center gap-4 mb-4">
              <span class="font-medium text-gray-700">Số lượng:</span>
              <div class="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                <button 
                  @click="quantity > 1 && quantity--"
                  class="px-4 py-2 hover:bg-gray-100 transition-colors"
                  :disabled="quantity <= 1"
                >
                  <Minus class="w-4 h-4" />
                </button>
                <input 
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stock"
                  class="w-16 text-center border-x-2 border-gray-300 py-2 outline-none"
                />
                <button 
                  @click="quantity < product.stock && quantity++"
                  class="px-4 py-2 hover:bg-gray-100 transition-colors"
                  :disabled="quantity >= product.stock"
                >
                  <Plus class="w-4 h-4" />
                </button>
              </div>
            </div>

            <div class="flex gap-4">
              <button 
                @click="addToCart"
                :disabled="product.stock === 0 || adding"
                class="flex-1 btn-primary py-4 text-lg"
              >
                <ShoppingCart class="w-5 h-5 inline mr-2" />
                {{ adding ? 'Đang thêm...' : 'Thêm vào giỏ hàng' }}
              </button>
              <button 
                @click="buyNow"
                :disabled="product.stock === 0"
                class="flex-1 btn-secondary py-4 text-lg"
              >
                <Zap class="w-5 h-5 inline mr-2" />
                Mua ngay
              </button>
            </div>
          </div>

          <!-- Shipping Info -->
          <div class="card bg-blue-50 border-2 border-blue-200">
            <div class="flex items-start gap-4">
              <Truck class="w-6 h-6 text-blue-600 mt-1" />
              <div>
                <h4 class="font-bold text-gray-900 mb-2">Thông tin vận chuyển</h4>
                <p class="text-sm text-gray-700 mb-2">
                  🚚 Giao hàng toàn quốc. Phí ship từ 15.000đ
                </p>
                <p class="text-sm text-gray-700">
                  ⚡ Giao nhanh 2-4 giờ nội thành HCM, HN
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div v-if="relatedProducts.length > 0" class="mt-20">
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-3xl font-bold text-gray-900">Sản phẩm liên quan</h2>
          <router-link to="/products" class="text-primary-600 hover:text-primary-700 font-medium">
            Xem tất cả →
          </router-link>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="item in relatedProducts" 
            :key="item.product_id"
            class="card card-hover cursor-pointer"
            @click="viewProduct(item.product_id)"
          >
            <img 
              :src="item.image_url || 'https://via.placeholder.com/300'" 
              :alt="item.name"
              class="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h3 class="font-bold text-gray-900 mb-2 line-clamp-2">{{ item.name }}</h3>
            <p class="text-2xl font-bold text-primary-600">{{ formatPrice(item.price) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { 
  ChevronRight, Package, ShoppingCart, Zap, Truck, 
  Star, CheckCircle, Sparkles, AlertTriangle, Plus, Minus 
} from 'lucide-vue-next';
import api from '../utils/axios';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const product = ref(null);
const relatedProducts = ref([]);
const loading = ref(true);
const adding = ref(false);
const quantity = ref(1);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const fetchProduct = async () => {
  loading.value = true;
  try {
    const { data } = await api.get(`/products/${route.params.id}`);
    product.value = data;
    
    // Fetch related products
    if (data.category_id) {
      const { data: related } = await api.get('/products', {
        params: { category_id: data.category_id, limit: 4 }
      });
      relatedProducts.value = related.products.filter(p => p.product_id !== data.product_id);
    }
  } catch (error) {
    console.error('Error fetching product:', error);
    alert('Không tìm thấy sản phẩm');
    router.push('/products');
  } finally {
    loading.value = false;
  }
};

const addToCart = async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login');
    return;
  }
  
  adding.value = true;
  try {
    await cartStore.addToCart(product.value, quantity.value);
    alert(`✅ Đã thêm ${quantity.value} sản phẩm vào giỏ hàng!`);
  } catch (error) {
    alert('❌ Có lỗi xảy ra. Vui lòng thử lại!');
  } finally {
    adding.value = false;
  }
};

const buyNow = async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login');
    return;
  }
  
  await addToCart();
  router.push('/checkout');
};

const viewProduct = (id) => {
  router.push(`/product/${id}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  fetchProduct();
};

onMounted(() => {
  fetchProduct();
});
</script>