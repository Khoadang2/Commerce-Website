<template>
  <div class="checkout-page">
    <div class="container-modern">
      <!-- Page Header -->
      <div class="page-header">
        <h1 class="page-title">Thanh toán</h1>
        <div class="checkout-steps">
          <div class="step step-active">
            <div class="step-number">1</div>
            <span class="step-label">Thông tin</span>
          </div>
          <div class="step-divider"></div>
          <div class="step">
            <div class="step-number">2</div>
            <span class="step-label">Thanh toán</span>
          </div>
          <div class="step-divider"></div>
          <div class="step">
            <div class="step-number">3</div>
            <span class="step-label">Hoàn tất</span>
          </div>
        </div>
      </div>

      <div class="checkout-layout">
        <!-- Checkout Form -->
        <div class="checkout-form">
          <!-- Shipping Info -->
          <div class="form-section">
            <div class="section-header">
              <div class="section-icon">
                <MapPin class="w-5 h-5 text-white" />
              </div>
              <h2 class="section-title">Thông tin giao hàng</h2>
            </div>

            <form @submit.prevent="handleOrder" class="form-content">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">Họ và tên *</label>
                  <input
                    v-model="form.full_name"
                    type="text"
                    required
                    class="input-field"
                    placeholder="Nguyễn Văn A"
                  />
                </div>

                <div class="form-group">
                  <label class="form-label">Số điện thoại *</label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    class="input-field"
                    placeholder="0123456789"
                  />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  class="input-field"
                  placeholder="email@example.com"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Địa chỉ giao hàng *</label>
                <textarea
                  v-model="form.address"
                  required
                  rows="3"
                  class="input-field"
                  placeholder="Số nhà, đường, phường, quận, thành phố"
                ></textarea>
              </div>

              <div class="form-group">
                <label class="form-label">Ghi chú đơn hàng</label>
                <textarea
                  v-model="form.note"
                  rows="2"
                  class="input-field"
                  placeholder="Ghi chú về đơn hàng, ví dụ: thời gian giao hàng..."
                ></textarea>
              </div>
            </form>
          </div>

          <!-- Payment Method -->
          <div class="form-section">
            <div class="section-header">
              <div class="section-icon section-icon-success">
                <CreditCard class="w-5 h-5 text-white" />
              </div>
              <h2 class="section-title">Phương thức thanh toán</h2>
            </div>

            <div class="payment-methods">
              <label 
                class="payment-option"
                :class="{ 'payment-option-active': form.payment_method === 'COD' }"
              >
                <input
                  v-model="form.payment_method"
                  type="radio"
                  value="COD"
                  class="payment-radio"
                />
                <div class="payment-content">
                  <div class="payment-icon">
                    <Banknote class="w-6 h-6" />
                  </div>
                  <div class="payment-details">
                    <div class="payment-title">Thanh toán khi nhận hàng (COD)</div>
                    <div class="payment-description">Thanh toán bằng tiền mặt khi nhận hàng</div>
                  </div>
                </div>
              </label>

              <label 
                class="payment-option"
                :class="{ 'payment-option-active': form.payment_method === 'Banking' }"
              >
                <input
                  v-model="form.payment_method"
                  type="radio"
                  value="Banking"
                  class="payment-radio"
                />
                <div class="payment-content">
                  <div class="payment-icon">
                    <Smartphone class="w-6 h-6" />
                  </div>
                  <div class="payment-details">
                    <div class="payment-title">Chuyển khoản ngân hàng</div>
                    <div class="payment-description">Chuyển khoản qua ví điện tử hoặc ngân hàng</div>
                  </div>
                </div>
              </label>

              <label class="payment-option payment-option-disabled">
                <input type="radio" disabled class="payment-radio" />
                <div class="payment-content">
                  <div class="payment-icon">
                    <CreditCard class="w-6 h-6" />
                  </div>
                  <div class="payment-details">
                    <div class="payment-title">Thẻ tín dụng / Ghi nợ</div>
                    <div class="payment-description">Đang phát triển</div>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="order-summary">
          <div class="summary-card">
            <h3 class="summary-title">Đơn hàng của bạn</h3>
            
            <!-- Products -->
            <div class="products-list">
              <div 
                v-for="item in cartStore.cartItems" 
                :key="item.cart_id"
                class="product-item"
              >
                <img 
                  :src="item.image_url || 'https://via.placeholder.com/80'" 
                  :alt="item.name"
                  class="product-image"
                />
                <div class="product-details">
                  <div class="product-name">{{ item.name }}</div>
                  <div class="product-quantity">SL: {{ item.quantity }}</div>
                </div>
                <div class="product-price">{{ formatPrice(item.price * item.quantity) }}</div>
              </div>
            </div>

            <!-- Summary -->
            <div class="summary-totals">
              <div class="summary-row">
                <span>Tạm tính:</span>
                <span class="font-bold">{{ formatPrice(cartStore.cartTotal) }}</span>
              </div>
              
              <div class="summary-row">
                <span>Phí vận chuyển:</span>
                <span class="text-success font-bold">Miễn phí</span>
              </div>
              
              <div class="summary-divider"></div>
              
              <div class="summary-total">
                <span>Tổng cộng:</span>
                <span class="total-value">{{ formatPrice(cartStore.cartTotal) }}</span>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              @click="handleOrder"
              :disabled="submitting || cartStore.cartItems.length === 0"
              class="btn btn-primary submit-btn"
            >
              <Check class="w-5 h-5" />
              {{ submitting ? 'Đang xử lý...' : 'Đặt hàng' }}
            </button>

            <p class="terms-text">
              Bằng việc đặt hàng, bạn đồng ý với 
              <a href="#" class="terms-link">Điều khoản sử dụng</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  MapPin, CreditCard, Banknote, Smartphone, Check 
} from 'lucide-vue-next';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';
import api from '../utils/axios';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const form = ref({
  full_name: authStore.user?.full_name || '',
  phone: authStore.user?.phone || '',
  email: authStore.user?.email || '',
  address: authStore.user?.address || '',
  note: '',
  payment_method: 'COD'
});

const submitting = ref(false);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const handleOrder = async () => {
  if (cartStore.cartItems.length === 0) {
    alert('Giỏ hàng trống!');
    return;
  }

  if (!form.value.full_name || !form.value.phone || !form.value.address) {
    alert('Vui lòng điền đầy đủ thông tin giao hàng!');
    return;
  }

  submitting.value = true;

  try {
    const orderData = {
      items: cartStore.cartItems.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity
      })),
      shipping_address: `${form.value.full_name} - ${form.value.phone}\n${form.value.address}\n${form.value.note || ''}`,
      payment_method: form.value.payment_method
    };

    const { data } = await api.post('/orders', orderData);
    
    await cartStore.clearCart();
    
    alert('✅ Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
    router.push('/orders');
  } catch (error) {
    console.error('Order error:', error);
    alert('❌ Có lỗi xảy ra. Vui lòng thử lại!');
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  if (cartStore.cartItems.length === 0) {
    await cartStore.fetchCart();
    
    if (cartStore.cartItems.length === 0) {
      alert('Giỏ hàng trống! Vui lòng thêm sản phẩm trước khi thanh toán.');
      router.push('/products');
    }
  }
});
</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  padding: 2rem 0 4rem;
  background: var(--color-gray-50);
}

/* Page Header */
.page-header {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-gray-900);
  margin-bottom: 1.5rem;
}

.checkout-steps {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-gray-200);
}

.step {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.step-number {
  width: 40px;
  height: 40px;
  background: var(--color-gray-200);
  color: var(--color-gray-600);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.125rem;
}

.step-active .step-number {
  background: var(--color-primary);
  color: white;
}

.step-label {
  font-weight: 600;
  color: var(--color-gray-600);
  font-size: 0.9375rem;
}

.step-active .step-label {
  color: var(--color-gray-900);
}

.step-divider {
  flex: 1;
  height: 2px;
  background: var(--color-gray-200);
}

/* Checkout Layout */
.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  align-items: start;
}

/* Form Section */
.form-section {
  background: white;
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-gray-200);
  padding: 2rem;
  margin-bottom: 1.5rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.section-icon {
  width: 48px;
  height: 48px;
  background: var(--color-primary);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.section-icon-success {
  background: var(--color-success);
}

.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

/* Form */
.form-content {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-gray-700);
}

/* Payment Methods */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-option {
  display: flex;
  align-items: center;
  padding: 1.25rem;
  background: white;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-base);
}

.payment-option:hover:not(.payment-option-disabled) {
  border-color: var(--color-primary-light);
  background: var(--color-primary-50);
}

.payment-option-active {
  border-color: var(--color-primary);
  background: var(--color-primary-50);
}

.payment-option-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.payment-radio {
  width: 20px;
  height: 20px;
  margin-right: 1rem;
  cursor: pointer;
}

.payment-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.payment-icon {
  width: 48px;
  height: 48px;
  background: var(--color-gray-100);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray-600);
}

.payment-option-active .payment-icon {
  background: var(--color-primary);
  color: white;
}

.payment-details {
  flex: 1;
}

.payment-title {
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 0.25rem;
}

.payment-description {
  font-size: 0.875rem;
  color: var(--color-gray-600);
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

.summary-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-gray-900);
  margin-bottom: 1.5rem;
}

/* Products List */
.products-list {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1.5rem;
  padding-right: 0.5rem;
}

.products-list::-webkit-scrollbar {
  width: 6px;
}

.products-list::-webkit-scrollbar-track {
  background: var(--color-gray-100);
  border-radius: 3px;
}

.products-list::-webkit-scrollbar-thumb {
  background: var(--color-gray-300);
  border-radius: 3px;
}

.product-item {
  display: flex;
  gap: 0.75rem;
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-gray-200);
}

.product-item:last-child {
  border-bottom: none;
}

.product-image {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-md);
  object-fit: cover;
  background: var(--color-gray-100);
}

.product-details {
  flex: 1;
}

.product-name {
  font-weight: 600;
  color: var(--color-gray-900);
  font-size: 0.9375rem;
  margin-bottom: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-quantity {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.product-price {
  font-weight: 700;
  color: var(--color-primary);
  font-size: 0.9375rem;
}

/* Summary Totals */
.summary-totals {
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  font-size: 0.9375rem;
  color: var(--color-gray-700);
}

.summary-divider {
  height: 1px;
  background: var(--color-gray-200);
  margin: 0.75rem 0;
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

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 1.125rem;
  font-size: 1rem;
  margin-bottom: 1rem;
}

.terms-text {
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-gray-600);
  line-height: 1.5;
}

.terms-link {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 1024px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .checkout-steps {
    padding: 1rem;
  }
  
  .step-label {
    display: none;
  }
  
  .step-divider {
    min-width: 20px;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .payment-content {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>