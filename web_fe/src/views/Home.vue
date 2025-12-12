<template>
  <div class="home-modern">
    <!-- Hero Section - Clean & Minimal -->
    <section class="hero-section">
      <div class="container-modern">
        <div class="hero-grid">
          <!-- Left Content -->
          <div class="hero-content">
            <div class="hero-badge">
              <span class="badge-dot"></span>
              <span>Khuyến mãi đặc biệt</span>
            </div>
            
            <h1 class="hero-title">
              Mua sắm thông minh,
              <span class="text-accent">tiết kiệm hơn</span>
            </h1>
            
            <p class="hero-description">
              Khám phá hàng nghìn sản phẩm chất lượng với giá tốt nhất. 
              Giao hàng nhanh chóng, thanh toán an toàn.
            </p>
            
            <div class="hero-actions">
              <router-link to="/products" class="btn btn-primary">
                <ShoppingBag class="w-5 h-5" />
                Khám phá ngay
              </router-link>
              <router-link to="/about" class="btn btn-secondary">
                Tìm hiểu thêm
              </router-link>
            </div>
            
            <!-- Stats -->
            <div class="hero-stats">
              <div class="stat-item">
                <div class="stat-number">50K+</div>
                <div class="stat-label">Sản phẩm</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-number">10K+</div>
                <div class="stat-label">Khách hàng</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-number">99%</div>
                <div class="stat-label">Hài lòng</div>
              </div>
            </div>
          </div>
          
          <!-- Right Image -->
          <div class="hero-image">
            <div class="image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=800&fit=crop" 
                alt="Shopping Experience"
              />
            </div>
            
            <!-- Floating Card 1 -->
            <div class="floating-card card-1">
              <div class="card-icon">
                <Zap class="w-5 h-5 text-primary" />
              </div>
              <div>
                <div class="card-title">Giao nhanh 2-4h</div>
                <div class="card-subtitle">Nội thành HCM, HN</div>
              </div>
            </div>
            
            <!-- Floating Card 2 -->
            <div class="floating-card card-2">
              <div class="card-icon">
                <Shield class="w-5 h-5 text-success" />
              </div>
              <div>
                <div class="card-title">Thanh toán an toàn</div>
                <div class="card-subtitle">Bảo mật 100%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section section-modern">
      <div class="container-modern">
        <div class="section-header">
          <span class="section-badge">Ưu điểm</span>
          <h2 class="section-title">Tại sao chọn chúng tôi?</h2>
          <p class="section-description">
            Trải nghiệm mua sắm tuyệt vời với dịch vụ tốt nhất
          </p>
        </div>
        
        <div class="grid-modern grid-3">
          <div class="feature-card">
            <div class="feature-icon icon-primary">
              <Zap class="w-6 h-6" />
            </div>
            <h3 class="feature-title">Giao hàng nhanh</h3>
            <p class="feature-description">
              Giao hàng trong 2-4 giờ với đội ngũ vận chuyển chuyên nghiệp
            </p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon icon-success">
              <Shield class="w-6 h-6" />
            </div>
            <h3 class="feature-title">Thanh toán an toàn</h3>
            <p class="feature-description">
              Mọi giao dịch được mã hóa và bảo mật tuyệt đối
            </p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon icon-accent">
              <Sparkles class="w-6 h-6" />
            </div>
            <h3 class="feature-title">AI gợi ý thông minh</h3>
            <p class="feature-description">
              Công nghệ AI giúp tìm sản phẩm phù hợp với bạn
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products-section section-modern">
      <div class="container-modern">
        <div class="section-header-inline">
          <div>
            <span class="section-badge">Sản phẩm</span>
            <h2 class="section-title">Được yêu thích nhất</h2>
          </div>
          <router-link to="/products" class="btn btn-secondary">
            Xem tất cả
            <ArrowRight class="w-4 h-4" />
          </router-link>
        </div>

        <div v-if="loading" class="loading-container">
          <div class="loading-spinner-modern"></div>
        </div>

        <div v-else class="grid-modern grid-4">
          <div 
            v-for="product in products" 
            :key="product.product_id"
            class="product-card-modern"
            @click="$router.push(`/product/${product.product_id}`)"
          >
            <div class="product-image-modern">
              <img 
                :src="product.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'" 
                :alt="product.name"
              />
              <div v-if="product.stock < 10 && product.stock > 0" class="product-badge badge-warning">
                Sắp hết
              </div>
              <div v-else-if="product.stock === 0" class="product-badge badge-error">
                Hết hàng
              </div>
            </div>
            
            <div class="product-content-modern">
              <span class="product-category">{{ product.category_name || 'Sản phẩm' }}</span>
              <h3 class="product-title">{{ product.name }}</h3>
              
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
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section section-modern">
      <div class="container-modern">
        <div class="cta-card">
          <div class="cta-content">
            <h2 class="cta-title">Sẵn sàng mua sắm?</h2>
            <p class="cta-description">
              Đăng ký ngay để nhận ưu đãi đặc biệt và trải nghiệm mua sắm tuyệt vời
            </p>
            <div class="cta-actions">
              <router-link to="/register" class="btn btn-primary">
                Đăng ký miễn phí
              </router-link>
              <router-link to="/products" class="btn btn-secondary">
                Khám phá ngay
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  ShoppingBag, ShoppingCart, Sparkles, Zap, Shield, 
  ArrowRight, Star
} from 'lucide-vue-next';
import api from '../utils/axios';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const products = ref([]);
const loading = ref(true);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const fetchProducts = async () => {
  try {
    const { data } = await api.get('/products?limit=4');
    products.value = data.products;
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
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
});
</script>

<style scoped>
/* Hero Section */
.hero-section {
  padding: 4rem 0 6rem;
  background: linear-gradient(135deg, #F0F9FF 0%, #FFFFFF 100%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-content {
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: white;
  border: 1px solid var(--color-gray-200);
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-gray-700);
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-sm);
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: var(--color-success);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-gray-900);
  margin-bottom: 1.5rem;
}

.text-accent {
  color: var(--color-accent);
}

.hero-description {
  font-size: 1.125rem;
  color: var(--color-gray-600);
  margin-bottom: 2rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-gray-200);
  box-shadow: var(--shadow-sm);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.stat-divider {
  width: 1px;
  height: 2rem;
  background: var(--color-gray-200);
}

/* Hero Image */
.hero-image {
  position: relative;
}

.image-wrapper {
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
}

.image-wrapper img {
  width: 100%;
  height: auto;
  display: block;
}

.floating-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  animation: float 3s ease-in-out infinite;
}

.card-1 {
  top: 10%;
  right: -2rem;
}

.card-2 {
  bottom: 10%;
  left: -2rem;
  animation-delay: 1.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.card-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-50);
  border-radius: var(--radius-md);
}

.card-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.card-subtitle {
  font-size: 0.8125rem;
  color: var(--color-gray-600);
}

/* Section Styles */
.section-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 3rem;
}

.section-header-inline {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
}

.section-badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  background: var(--color-primary-50);
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: var(--radius-md);
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-gray-900);
  margin-bottom: 1rem;
}

.section-description {
  font-size: 1.125rem;
  color: var(--color-gray-600);
  line-height: 1.7;
}

/* Features */
.features-section {
  background: white;
}

.feature-card {
  text-align: center;
  padding: 2rem;
}

.feature-icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  border-radius: var(--radius-xl);
}

.icon-primary {
  background: var(--color-primary-50);
  color: var(--color-primary);
}

.icon-success {
  background: #D1FAE5;
  color: var(--color-success);
}

.icon-accent {
  background: #FED7AA;
  color: var(--color-accent);
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 0.75rem;
}

.feature-description {
  color: var(--color-gray-600);
  line-height: 1.6;
}

/* Products Section */
.products-section {
  background: var(--color-gray-50);
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.product-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: var(--radius-md);
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stars {
  display: flex;
  gap: 0.25rem;
}

.star-filled {
  width: 16px;
  height: 16px;
  color: #FBBF24;
  fill: currentColor;
}

.star-empty {
  width: 16px;
  height: 16px;
  color: var(--color-gray-300);
}

.rating-text {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.btn-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.btn-icon:hover {
  background: var(--color-primary-dark);
  transform: scale(1.05);
}

.btn-icon:disabled {
  background: var(--color-gray-300);
  cursor: not-allowed;
}

/* CTA Section */
.cta-section {
  background: var(--color-gray-900);
}

.cta-card {
  padding: 4rem;
  text-align: center;
  border-radius: var(--radius-2xl);
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1rem;
}

.cta-description {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  line-height: 1.7;
}

.cta-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.cta-actions .btn-secondary {
  background: white;
  color: var(--color-primary);
}

.cta-actions .btn-secondary:hover {
  background: var(--color-gray-100);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .hero-grid {
    gap: 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .floating-card {
    display: none;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 3rem 0 4rem;
  }
  
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-stats {
    gap: 1rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .section-header-inline {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .cta-card {
    padding: 3rem 2rem;
  }
  
  .cta-title {
    font-size: 2rem;
  }
}

@media (max-width: 640px) {
  .hero-actions {
    flex-direction: column;
  }
  
  .hero-actions .btn {
    width: 100%;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1.5rem;
    align-items: stretch;
  }
  
  .stat-divider {
    width: 100%;
    height: 1px;
  }
  
  .cta-actions {
    flex-direction: column;
  }
  
  .cta-actions .btn {
    width: 100%;
  }
}
</style>