<template>
  <div class="cart-page">
    <div class="container-modern">
      <!-- Page Header -->
      <div class="page-header">
        <div class="header-icon">
          <ShoppingCart class="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 class="page-title">Giỏ hàng của bạn</h1>
          <p class="page-description">
            Bạn có <span class="text-primary font-bold">{{ cartStore.cartCount }}</span> sản phẩm
          </p>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-if="!loading && cartStore.cartItems.length === 0" class="empty-state">
        <div class="empty-icon">
          <ShoppingCart class="w-20 h-20" />
        </div>
        <h3 class="empty-title">Giỏ hàng trống</h3>
        <p class="empty-description">
          Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm nhé! 🛍️
        </p>
        <router-link to="/products" class="btn btn-primary">
          <ShoppingBag class="w-5 h-5" />
          Khám phá sản phẩm
        </router-link>
      </div>

      <!-- Cart Items -->
      <div v-else class="cart-layout">
        <!-- Items List -->
        <div class="cart-items">
          <div 
            v-for="(item, index) in cartStore.cartItems" 
            :key="item.cart_id"
            class="cart-item"
            :style="`animation-delay: ${index * 0.05}s`"
          >
            <div class="item-image" @click="$router.push(`/product/${item.product_id}`)">
              <img 
                :src="item.image_url || 'https://via.placeholder.com/150'" 
                :alt="item.name"
              />
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <div>
                  <h3 
                    class="item-title"
                    @click="$router.push(`/product/${item.product_id}`)"
                  >
                    {{ item.name }}
                  </h3>
                  <span class="item-category">{{ item.category_name || 'Sản phẩm' }}</span>
                </div>
                <div class="item-price">{{ formatPrice(item.price) }}</div>
              </div>
              
              <div class="item-footer">
                <!-- Quantity Controls -->
                <div class="quantity-control">
                  <button 
                    @click="updateQuantity(item.cart_id, item.quantity - 1)"
                    :disabled="item.quantity <= 1 || updating[item.cart_id]"
                    class="quantity-btn"
                  >
                    <Minus class="w-4 h-4" />
                  </button>
                  <div class="quantity-value">{{ item.quantity }}</div>
                  <button 
                    @click="updateQuantity(item.cart_id, item.quantity + 1)"
                    :disabled="item.quantity >= item.stock || updating[item.cart_id]"
                    class="quantity-btn"
                  >
                    <Plus class="w-4 h-4" />
                  </button>
                </div>

                <!-- Stock Info -->
                <div class="stock-info">
                  <Package class="w-4 h-4" />
                  <span>Còn <strong>{{ item.stock }}</strong> SP</span>
                </div>

                <!-- Actions -->
                <div class="item-actions">
                  <button 
                    @click="removeItem(item.cart_id)"
                    :disabled="updating[item.cart_id]"
                    class="btn-remove"
                  >
                    <Trash2 class="w-4 h-4" />
                    Xóa
                  </button>
                  
                  <div class="subtotal">
                    <span class="subtotal-label">Thành tiền:</span>
                    <span class="subtotal-value">{{ formatPrice(item.price * item.quantity) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="order-summary">
          <div class="summary-card">
            <div class="summary-header">
              <div class="summary-icon">
                <Calculator class="w-6 h-6 text-white" />
              </div>
              <h3 class="summary-title">Tóm tắt đơn hàng</h3>
            </div>
            
            <div class="summary-body">
              <div class="summary-row">
                <span>Tạm tính:</span>
                <span class="font-bold">{{ formatPrice(cartStore.cartTotal) }}</span>
              </div>
              
              <div class="summary-row summary-highlight">
                <span class="flex items-center gap-2">
                  <Sparkles class="w-4 h-4" />
                  Phí vận chuyển:
                </span>
                <span class="font-bold text-success">Miễn phí</span>
              </div>
              
              <div class="summary-divider"></div>
              
              <div class="summary-total">
                <span>Tổng cộng:</span>
                <span class="total-value">{{ formatPrice(cartStore.cartTotal) }}</span>
              </div>
            </div>

            <!-- Voucher -->
            <div class="voucher-section">
              <label class="voucher-label">
                <Tag class="w-4 h-4" />
                Mã giảm giá
              </label>
              <div class="voucher-input-group">
                <input 
                  v-model="voucherCode"
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  class="voucher-input"
                />
                <button class="btn btn-secondary voucher-btn">
                  Áp dụng
                </button>
              </div>
            </div>

            <!-- Checkout Button -->
            <router-link 
              to="/checkout"
              class="btn btn-primary checkout-btn"
            >
              <CreditCard class="w-5 h-5" />
              Thanh toán ngay
            </router-link>

            <router-link 
              to="/products"
              class="btn btn-secondary continue-btn"
            >
              <ArrowLeft class="w-5 h-5" />
              Tiếp tục mua sắm
            </router-link>

            <!-- Trust Badges -->
            <div class="trust-badges">
              <div class="trust-item">
                <div class="trust-icon trust-icon-success">
                  <Shield class="w-5 h-5" />
                </div>
                <span>Thanh toán bảo mật 100%</span>
              </div>
              <div class="trust-item">
                <div class="trust-icon trust-icon-primary">
                  <Truck class="w-5 h-5" />
                </div>
                <span>Giao hàng nhanh 2-4 giờ</span>
              </div>
              <div class="trust-item">
                <div class="trust-icon trust-icon-accent">
                  <RefreshCw class="w-5 h-5" />
                </div>
                <span>Đổi trả trong 7 ngày</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { 
  ShoppingCart, ShoppingBag, Plus, Minus, Trash2, 
  CreditCard, ArrowLeft, Shield, Truck, RefreshCw,
  Package, Calculator, Tag, Sparkles
} from 'lucide-vue-next';
import { useCartStore } from '../stores/cart';

const cartStore = useCartStore();
const loading = ref(true);
const updating = ref({});
const voucherCode = ref('');

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const updateQuantity = async (cartId, newQuantity) => {
  if (newQuantity < 1) return;
  
  updating.value[cartId] = true;
  try {
    await cartStore.updateQuantity(cartId, newQuantity);
  } catch (error) {
    alert('❌ Có lỗi xảy ra. Vui lòng thử lại!');
  } finally {
    updating.value[cartId] = false;
  }
};

const removeItem = async (cartId) => {
  if (!confirm('Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?')) return;
  
  updating.value[cartId] = true;
  try {
    await cartStore.removeFromCart(cartId);
  } catch (error) {
    alert('❌ Có lỗi xảy ra. Vui lòng thử lại!');
  } finally {
    updating.value[cartId] = false;
  }
};

onMounted(async () => {
  await cartStore.fetchCart();
  loading.value = false;
});
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  padding: 2rem 0 4rem;
  background: var(--color-gray-50);
}

/* Page Header */
.page-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.header-icon {
  width: 64px;
  height: 64px;
  background: var(--color-primary);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-lg);
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-gray-900);
  margin-bottom: 0.25rem;
}

.page-description {
  font-size: 1.125rem;
  color: var(--color-gray-600);
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
}

.empty-icon {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gray-100);
  border-radius: var(--radius-2xl);
  color: var(--color-gray-400);
  margin-bottom: 2rem;
}

.empty-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 0.5rem;
}

.empty-description {
  font-size: 1.125rem;
  color: var(--color-gray-600);
  margin-bottom: 2rem;
  line-height: 1.6;
}

/* Cart Layout */
.cart-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  align-items: start;
}

/* Cart Items */
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-gray-200);
  transition: all var(--transition-base);
  animation: fadeInUp 0.5s ease-out;
}

.cart-item:hover {
  box-shadow: var(--shadow-md);
}

.item-image {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  background: var(--color-gray-100);
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.item-image:hover img {
  transform: scale(1.05);
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.item-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: color var(--transition-base);
}

.item-title:hover {
  color: var(--color-primary);
}

.item-category {
  display: inline-block;
  padding: 0.25rem 0.625rem;
  background: var(--color-primary-50);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: var(--radius-md);
}

.item-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
}

.item-footer {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

/* Quantity Control */
.quantity-control {
  display: flex;
  align-items: center;
  background: var(--color-gray-50);
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.quantity-btn {
  padding: 0.75rem;
  background: none;
  border: none;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-btn:hover:not(:disabled) {
  background: var(--color-gray-100);
  color: var(--color-primary);
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-value {
  padding: 0.75rem 1.5rem;
  font-weight: 700;
  font-size: 1rem;
  min-width: 60px;
  text-align: center;
  background: white;
  border-left: 2px solid var(--color-gray-200);
  border-right: 2px solid var(--color-gray-200);
}

/* Stock Info */
.stock-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9375rem;
  color: var(--color-gray-600);
}

/* Item Actions */
.item-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-left: auto;
}

.btn-remove {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1rem;
  background: none;
  border: none;
  color: var(--color-error);
  font-weight: 600;
  font-size: 0.9375rem;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
  font-family: inherit;
}

.btn-remove:hover {
  background: #FEE2E2;
}

.subtotal {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
}

.subtotal-label {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.subtotal-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
}

/* Order Summary */
.order-summary {
  position: sticky;
  top: 100px;
}

.summary-card {
  background: white;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-gray-200);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
}

.summary-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.summary-icon {
  width: 48px;
  height: 48px;
  background: var(--color-success);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.summary-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.summary-body {
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.875rem;
  font-size: 0.9375rem;
  color: var(--color-gray-700);
}

.summary-highlight {
  background: #D1FAE5;
  border-radius: var(--radius-md);
  margin: 0.5rem 0;
}

.summary-divider {
  height: 1px;
  background: var(--color-gray-200);
  margin: 1rem 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: var(--color-primary-50);
  border-radius: var(--radius-lg);
}

.summary-total span:first-child {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.total-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-primary);
}

/* Voucher Section */
.voucher-section {
  padding: 1.25rem;
  background: #FEF3C7;
  border-radius: var(--radius-lg);
  margin-bottom: 1rem;
}

.voucher-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-gray-700);
  margin-bottom: 0.75rem;
}

.voucher-input-group {
  display: flex;
  gap: 0.5rem;
}

.voucher-input {
  flex: 1;
  padding: 0.75rem;
  font-size: 0.875rem;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-md);
  background: white;
}

.voucher-input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.voucher-btn {
  padding: 0.75rem 1.25rem;
  font-size: 0.875rem;
  white-space: nowrap;
}

/* Buttons */
.checkout-btn {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

.continue-btn {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
}

/* Trust Badges */
.trust-badges {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-gray-200);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-gray-700);
}

.trust-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.trust-icon-success {
  background: #D1FAE5;
  color: var(--color-success);
}

.trust-icon-primary {
  background: var(--color-primary-50);
  color: var(--color-primary);
}

.trust-icon-accent {
  background: #FED7AA;
  color: var(--color-accent);
}

/* Responsive */
@media (max-width: 1024px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .header-icon {
    width: 56px;
    height: 56px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .cart-item {
    flex-direction: column;
  }
  
  .item-image {
    width: 100%;
    height: 200px;
  }
  
  .item-header {
    flex-direction: column;
  }
  
  .item-footer {
    flex-direction: column;
    align-items: stretch;
  }
  
  .item-actions {
    flex-direction: column;
    margin-left: 0;
    align-items: stretch;
  }
  
  .subtotal {
    align-items: flex-start;
  }
}
</style>