<template>
  <div class="min-h-screen py-12 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Lịch sử đơn hàng</h1>

      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-20">
        <div class="loading-spinner"></div>
      </div>

      <!-- Empty State -->
      <div v-else-if="orders.length === 0" class="text-center py-20">
        <div class="card max-w-md mx-auto">
          <Package class="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h3 class="text-2xl font-bold text-gray-900 mb-2">Chưa có đơn hàng</h3>
          <p class="text-gray-600 mb-6">Bạn chưa có đơn hàng nào</p>
          <router-link to="/products" class="btn-primary inline-block">
            <ShoppingBag class="w-5 h-5 inline mr-2" />
            Mua sắm ngay
          </router-link>
        </div>
      </div>

      <!-- Orders List -->
      <div v-else class="space-y-6">
        <div 
          v-for="order in orders" 
          :key="order.order_id"
          class="card hover:shadow-lg transition-shadow"
        >
          <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h3 class="text-xl font-bold text-gray-900">
                  Đơn hàng #{{ order.order_id }}
                </h3>
                <span :class="['badge', getStatusClass(order.status)]">
                  {{ getStatusText(order.status) }}
                </span>
              </div>
              <p class="text-gray-600">
                <Calendar class="w-4 h-4 inline mr-1" />
                {{ formatDate(order.created_at) }}
              </p>
            </div>
            
            <div class="text-right">
              <p class="text-sm text-gray-600 mb-1">Tổng tiền:</p>
              <p class="text-3xl font-bold text-primary-600">
                {{ formatPrice(order.total_amount) }}
              </p>
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t-2 border-gray-100">
            <div class="flex items-center gap-2 text-gray-700">
              <Package class="w-5 h-5" />
              <span>{{ order.total_items }} sản phẩm</span>
            </div>

            <button
              @click="viewOrderDetail(order.order_id)"
              class="btn-secondary py-2 px-4"
            >
              <Eye class="w-4 h-4 inline mr-2" />
              Xem chi tiết
            </button>
          </div>
        </div>
      </div>

      <!-- Order Detail Modal -->
      <div 
        v-if="showDetailModal"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        @click.self="showDetailModal = false"
      >
        <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
          <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
            <h2 class="text-2xl font-bold text-gray-900">
              Chi tiết đơn hàng #{{ selectedOrder?.order_id }}
            </h2>
            <button 
              @click="showDetailModal = false"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X class="w-6 h-6" />
            </button>
          </div>

          <div v-if="selectedOrder" class="p-6 space-y-6">
            <!-- Status & Date -->
            <div class="flex items-center justify-between">
              <span :class="['badge text-lg', getStatusClass(selectedOrder.status)]">
                {{ getStatusText(selectedOrder.status) }}
              </span>
              <span class="text-gray-600">
                {{ formatDate(selectedOrder.created_at) }}
              </span>
            </div>

            <!-- Shipping Address -->
            <div class="card bg-blue-50 border-2 border-blue-200">
              <div class="flex items-start gap-3">
                <MapPin class="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 class="font-bold text-gray-900 mb-2">Địa chỉ giao hàng</h3>
                  <p class="text-gray-700 whitespace-pre-line">{{ selectedOrder.shipping_address }}</p>
                </div>
              </div>
            </div>

            <!-- Payment Method -->
            <div class="flex items-center gap-3 text-gray-700">
              <CreditCard class="w-5 h-5" />
              <span>
                <strong>Phương thức thanh toán:</strong> 
                {{ selectedOrder.payment_method === 'COD' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản ngân hàng' }}
              </span>
            </div>

            <!-- Order Items -->
            <div>
              <h3 class="font-bold text-gray-900 mb-4">Sản phẩm đã đặt</h3>
              <div class="space-y-4">
                <div 
                  v-for="item in selectedOrder.items" 
                  :key="item.order_item_id"
                  class="flex gap-4 pb-4 border-b border-gray-200"
                >
                  <img 
                    :src="item.image_url || 'https://via.placeholder.com/100'" 
                    :alt="item.name"
                    class="w-20 h-20 object-cover rounded-xl"
                  />
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900 mb-1">{{ item.name }}</h4>
                    <p class="text-gray-600">Số lượng: {{ item.quantity }}</p>
                    <p class="text-primary-600 font-bold">{{ formatPrice(item.price) }}</p>
                  </div>
                  <div class="text-right">
                    <p class="text-gray-600 text-sm mb-1">Thành tiền:</p>
                    <p class="text-xl font-bold text-gray-900">
                      {{ formatPrice(item.subtotal) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Total -->
            <div class="card bg-primary-50 border-2 border-primary-200">
              <div class="flex items-center justify-between">
                <span class="text-xl font-bold text-gray-900">Tổng cộng:</span>
                <span class="text-3xl font-bold text-primary-600">
                  {{ formatPrice(selectedOrder.total_amount) }}
                </span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-4">
              <button 
                v-if="selectedOrder.status === 'pending'"
                @click="cancelOrder(selectedOrder.order_id)"
                class="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                Hủy đơn hàng
              </button>
              <button 
                @click="reorder"
                class="flex-1 btn-primary py-3"
              >
                <RefreshCw class="w-4 h-4 inline mr-2" />
                Đặt lại
              </button>
            </div>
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
  Package, ShoppingBag, Eye, Calendar, MapPin, 
  CreditCard, X, RefreshCw 
} from 'lucide-vue-next';
import api from '../utils/axios';

const router = useRouter();
const orders = ref([]);
const selectedOrder = ref(null);
const showDetailModal = ref(false);
const loading = ref(true);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const formatDate = (date) => {
  return new Date(date).toLocaleString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getStatusClass = (status) => {
  const classes = {
    pending: 'badge-warning',
    processing: 'badge-info',
    shipped: 'badge-info',
    delivered: 'badge-success',
    cancelled: 'badge-danger'
  };
  return classes[status] || 'badge-info';
};

const getStatusText = (status) => {
  const texts = {
    pending: 'Chờ xử lý',
    processing: 'Đang xử lý',
    shipped: 'Đang giao',
    delivered: 'Đã giao',
    cancelled: 'Đã hủy'
  };
  return texts[status] || status;
};

const fetchOrders = async () => {
  loading.value = true;
  try {
    const { data } = await api.get('/orders/my-orders');
    orders.value = data;
  } catch (error) {
    console.error('Error fetching orders:', error);
  } finally {
    loading.value = false;
  }
};

const viewOrderDetail = async (orderId) => {
  try {
    const { data } = await api.get(`/orders/${orderId}`);
    selectedOrder.value = data;
    showDetailModal.value = true;
  } catch (error) {
    console.error('Error fetching order detail:', error);
    alert('Không thể tải chi tiết đơn hàng');
  }
};

const cancelOrder = async (orderId) => {
  if (!confirm('Bạn có chắc muốn hủy đơn hàng này?')) return;
  
  try {
    await api.patch(`/orders/${orderId}/status`, { status: 'cancelled' });
    alert('Đã hủy đơn hàng');
    showDetailModal.value = false;
    fetchOrders();
  } catch (error) {
    console.error('Error cancelling order:', error);
    alert('Không thể hủy đơn hàng');
  }
};

const reorder = () => {
  showDetailModal.value = false;
  router.push('/products');
};

onMounted(() => {
  fetchOrders();
});
</script>