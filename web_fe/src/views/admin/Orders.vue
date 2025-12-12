<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-900">Quản lý đơn hàng</h1>
      <div class="flex items-center gap-2">
        <span class="text-gray-600">Tổng: <strong>{{ orders.length }}</strong> đơn</span>
      </div>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="flex gap-4">
        <select v-model="filterStatus" @change="fetchOrders" class="input-field w-48">
          <option value="">Tất cả trạng thái</option>
          <option value="pending">Chờ xử lý</option>
          <option value="processing">Đang xử lý</option>
          <option value="shipped">Đang giao</option>
          <option value="delivered">Đã giao</option>
          <option value="cancelled">Đã hủy</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Mã ĐH</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Khách hàng</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ngày đặt</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Số lượng</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tổng tiền</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Trạng thái</th>
              <th class="px-6 py-4 text-right text-sm font-semibold text-gray-900">Hành động</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="order in orders" :key="order.order_id" class="hover:bg-gray-50">
              <td class="px-6 py-4 font-mono text-sm text-gray-900">
                #{{ order.order_id }}
              </td>
              <td class="px-6 py-4">
                <div>
                  <p class="font-semibold text-gray-900">{{ order.full_name }}</p>
                  <p class="text-sm text-gray-600">@{{ order.username }}</p>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">
                {{ formatDate(order.created_at) }}
              </td>
              <td class="px-6 py-4 text-gray-900">
                {{ order.items_count }} sản phẩm
              </td>
              <td class="px-6 py-4 font-bold text-primary-600">
                {{ formatPrice(order.total_amount) }}
              </td>
              <td class="px-6 py-4">
                <select 
                  :value="order.status"
                  @change="updateStatus(order.order_id, $event.target.value)"
                  :class="['badge', getStatusClass(order.status), 'cursor-pointer']"
                >
                  <option value="pending">Chờ xử lý</option>
                  <option value="processing">Đang xử lý</option>
                  <option value="shipped">Đang giao</option>
                  <option value="delivered">Đã giao</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </td>
              <td class="px-6 py-4 text-right">
                <button 
                  @click="viewOrderDetail(order.order_id)"
                  class="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Xem chi tiết"
                >
                  <Eye class="w-5 h-5 text-blue-600" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Order Detail Modal -->
    <div 
      v-if="showDetailModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="showDetailModal = false"
    >
      <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-gray-900">
            Chi tiết đơn hàng #{{ selectedOrder?.order_id }}
          </h2>
          <button @click="showDetailModal = false" class="p-2 hover:bg-gray-100 rounded-lg">
            <X class="w-6 h-6" />
          </button>
        </div>

        <div v-if="selectedOrder" class="p-6 space-y-6">
          <!-- Customer Info -->
          <div class="grid md:grid-cols-2 gap-6">
            <div class="card bg-blue-50 border-2 border-blue-200">
              <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <User class="w-5 h-5 text-blue-600" />
                Thông tin khách hàng
              </h3>
              <div class="space-y-2 text-sm">
                <p><strong>Tên:</strong> {{ selectedOrder.full_name }}</p>
                <p><strong>Username:</strong> @{{ selectedOrder.username }}</p>
              </div>
            </div>

            <div class="card bg-green-50 border-2 border-green-200">
              <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <MapPin class="w-5 h-5 text-green-600" />
                Địa chỉ giao hàng
              </h3>
              <p class="text-sm text-gray-700 whitespace-pre-line">
                {{ selectedOrder.shipping_address }}
              </p>
            </div>
          </div>

          <!-- Order Info -->
          <div class="grid md:grid-cols-3 gap-4">
            <div class="card text-center">
              <p class="text-gray-600 text-sm mb-1">Ngày đặt</p>
              <p class="font-bold text-gray-900">{{ formatDate(selectedOrder.created_at) }}</p>
            </div>
            <div class="card text-center">
              <p class="text-gray-600 text-sm mb-1">Thanh toán</p>
              <p class="font-bold text-gray-900">
                {{ selectedOrder.payment_method === 'COD' ? 'COD' : 'Chuyển khoản' }}
              </p>
            </div>
            <div class="card text-center">
              <p class="text-gray-600 text-sm mb-1">Trạng thái</p>
              <span :class="['badge', getStatusClass(selectedOrder.status)]">
                {{ getStatusText(selectedOrder.status) }}
              </span>
            </div>
          </div>

          <!-- Order Items -->
          <div class="card">
            <h3 class="font-bold text-gray-900 mb-4">Sản phẩm đã đặt</h3>
            <div class="space-y-4">
              <div 
                v-for="item in selectedOrder.items" 
                :key="item.order_item_id"
                class="flex gap-4 pb-4 border-b border-gray-200 last:border-0"
              >
                <img 
                  :src="item.image_url || 'https://via.placeholder.com/100'" 
                  :alt="item.name"
                  class="w-20 h-20 object-cover rounded-xl"
                />
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900">{{ item.name }}</h4>
                  <p class="text-gray-600 text-sm">{{ formatPrice(item.price) }} x {{ item.quantity }}</p>
                </div>
                <div class="text-right">
                  <p class="font-bold text-gray-900">{{ formatPrice(item.subtotal) }}</p>
                </div>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t-2 border-gray-200">
              <div class="flex items-center justify-between">
                <span class="text-xl font-bold text-gray-900">Tổng cộng:</span>
                <span class="text-3xl font-bold text-primary-600">
                  {{ formatPrice(selectedOrder.total_amount) }}
                </span>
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
import { Eye, User, MapPin, X } from 'lucide-vue-next';
import api from '../../utils/axios';

const orders = ref([]);
const selectedOrder = ref(null);
const showDetailModal = ref(false);
const filterStatus = ref('');

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('vi-VN');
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
  try {
    const params = filterStatus.value ? { status: filterStatus.value } : {};
    const { data } = await api.get('/orders', { params });
    orders.value = data;
  } catch (error) {
    console.error('Error fetching orders:', error);
  }
};

const viewOrderDetail = async (orderId) => {
  try {
    const { data } = await api.get(`/orders/${orderId}`);
    selectedOrder.value = data;
    showDetailModal.value = true;
  } catch (error) {
    console.error('Error fetching order detail:', error);
  }
};

const updateStatus = async (orderId, newStatus) => {
  try {
    await api.patch(`/orders/${orderId}/status`, { status: newStatus });
    alert('Cập nhật trạng thái thành công!');
    fetchOrders();
  } catch (error) {
    alert('Có lỗi xảy ra!');
  }
};

onMounted(() => {
  fetchOrders();
});
</script>