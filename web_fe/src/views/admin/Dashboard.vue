<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8 animate-fade-in-down">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-4xl font-black text-gray-900 mb-2">
              Dashboard Quản Trị
            </h1>
            <p class="text-gray-600">Chào mừng trở lại, Admin! 👋</p>
          </div>
          <div class="flex items-center gap-3">
            <button class="btn-secondary">
              <Download class="w-4 h-4 mr-2" />
              Xuất báo cáo
            </button>
            <button class="btn-primary group">
              <Sparkles class="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500" />
              AI Insights
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Revenue Card -->
        <div class="card-gradient card-hover group cursor-pointer animate-fade-in-up" style="animation-delay: 0.1s;">
          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <DollarSign class="w-7 h-7 text-white" />
            </div>
            <div class="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
              <TrendingUp class="w-4 h-4" />
              +12.5%
            </div>
          </div>
          <div class="space-y-1">
            <p class="text-sm text-gray-600 font-medium">Doanh thu tháng</p>
            <h3 class="text-3xl font-black gradient-text">{{ stats.revenue }}</h3>
            <p class="text-xs text-gray-500">+2.5M so với tháng trước</p>
          </div>
        </div>

        <!-- Orders Card -->
        <div class="card-gradient card-hover group cursor-pointer animate-fade-in-up" style="animation-delay: 0.2s;">
          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <ShoppingBag class="w-7 h-7 text-white" />
            </div>
            <div class="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
              <TrendingUp class="w-4 h-4" />
              +8.2%
            </div>
          </div>
          <div class="space-y-1">
            <p class="text-sm text-gray-600 font-medium">Đơn hàng</p>
            <h3 class="text-3xl font-black gradient-text">{{ stats.orders }}</h3>
            <p class="text-xs text-gray-500">{{ stats.pending }} đang xử lý</p>
          </div>
        </div>

        <!-- Customers Card -->
        <div class="card-gradient card-hover group cursor-pointer animate-fade-in-up" style="animation-delay: 0.3s;">
          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Users class="w-7 h-7 text-white" />
            </div>
            <div class="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">
              <TrendingUp class="w-4 h-4" />
              +15.3%
            </div>
          </div>
          <div class="space-y-1">
            <p class="text-sm text-gray-600 font-medium">Khách hàng</p>
            <h3 class="text-3xl font-black gradient-text-success">{{ stats.customers }}</h3>
            <p class="text-xs text-gray-500">+156 khách mới</p>
          </div>
        </div>

        <!-- Products Card -->
        <div class="card-gradient card-hover group cursor-pointer animate-fade-in-up" style="animation-delay: 0.4s;">
          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Package class="w-7 h-7 text-white" />
            </div>
            <div class="flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-bold">
              <TrendingUp class="w-4 h-4" />
              +5.1%
            </div>
          </div>
          <div class="space-y-1">
            <p class="text-sm text-gray-600 font-medium">Sản phẩm</p>
            <h3 class="text-3xl font-black gradient-text">{{ stats.products }}</h3>
            <p class="text-xs text-gray-500">125 sản phẩm mới</p>
          </div>
        </div>
      </div>

      <!-- AI Insights Section -->
      <div class="grid lg:grid-cols-3 gap-6 mb-8">
        <!-- AI Predictions -->
        <div class="lg:col-span-2 card-gradient animate-fade-in-up" style="animation-delay: 0.5s;">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
              <Brain class="w-6 h-6 text-white" />
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-gray-900">AI Insights & Predictions</h3>
              <p class="text-sm text-gray-600">Phân tích thông minh bởi AI</p>
            </div>
            <button 
              @click="generateAIInsights"
              :disabled="generatingInsights"
              class="btn-primary text-sm py-2"
            >
              <Sparkles class="w-4 h-4 mr-2" />
              {{ generatingInsights ? 'Analyzing...' : 'Phân tích' }}
            </button>
          </div>

          <div v-if="aiInsights.length === 0 && !generatingInsights" class="text-center py-12">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles class="w-10 h-10 text-purple-600" />
            </div>
            <p class="text-gray-600 mb-4">Nhấn "Phân tích" để AI tạo insights cho bạn</p>
          </div>

          <div v-if="generatingInsights" class="space-y-3">
            <div v-for="i in 3" :key="i" class="animate-pulse">
              <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div class="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>

          <div v-else class="space-y-4">
            <div 
              v-for="(insight, index) in aiInsights" 
              :key="index"
              class="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border-l-4 hover:shadow-lg transition-all duration-300"
              :class="{
                'border-blue-500': insight.type === 'trend',
                'border-green-500': insight.type === 'opportunity',
                'border-orange-500': insight.type === 'warning',
                'border-purple-500': insight.type === 'prediction'
              }"
            >
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  :class="{
                    'bg-blue-100': insight.type === 'trend',
                    'bg-green-100': insight.type === 'opportunity',
                    'bg-orange-100': insight.type === 'warning',
                    'bg-purple-100': insight.type === 'prediction'
                  }"
                >
                  <TrendingUp v-if="insight.type === 'trend'" class="w-5 h-5" :class="{
                    'text-blue-600': insight.type === 'trend'
                  }" />
                  <Target v-if="insight.type === 'opportunity'" class="w-5 h-5 text-green-600" />
                  <AlertTriangle v-if="insight.type === 'warning'" class="w-5 h-5 text-orange-600" />
                  <Zap v-if="insight.type === 'prediction'" class="w-5 h-5 text-purple-600" />
                </div>
                <div class="flex-1">
                  <h4 class="font-bold text-gray-900 mb-1">{{ insight.title }}</h4>
                  <p class="text-sm text-gray-600">{{ insight.description }}</p>
                  <div class="mt-2 flex items-center gap-2">
                    <span class="text-xs px-2 py-1 rounded-full font-semibold"
                      :class="{
                        'bg-blue-100 text-blue-700': insight.type === 'trend',
                        'bg-green-100 text-green-700': insight.type === 'opportunity',
                        'bg-orange-100 text-orange-700': insight.type === 'warning',
                        'bg-purple-100 text-purple-700': insight.type === 'prediction'
                      }"
                    >
                      {{ insight.impact }}
                    </span>
                    <span class="text-xs text-gray-500">{{ insight.confidence }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card-gradient animate-fade-in-up" style="animation-delay: 0.6s;">
          <h3 class="text-xl font-bold text-gray-900 mb-6">Thao tác nhanh</h3>
          <div class="space-y-3">
            <router-link to="/admin/products" class="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl hover:bg-white/80 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Package class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <div class="font-semibold text-gray-900">Quản lý sản phẩm</div>
                <div class="text-xs text-gray-600">{{ stats.products }} sản phẩm</div>
              </div>
              <ArrowRight class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </router-link>

            <router-link to="/admin/orders" class="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl hover:bg-white/80 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <ShoppingBag class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <div class="font-semibold text-gray-900">Đơn hàng</div>
                <div class="text-xs text-gray-600">{{ stats.pending }} cần xử lý</div>
              </div>
              <ArrowRight class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </router-link>

            <router-link to="/admin/users" class="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl hover:bg-white/80 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Users class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <div class="font-semibold text-gray-900">Người dùng</div>
                <div class="text-xs text-gray-600">{{ stats.customers }} khách hàng</div>
              </div>
              <ArrowRight class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </router-link>

            <router-link to="/admin/categories" class="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl hover:bg-white/80 transition-all duration-300 group">
              <div class="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Layers class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <div class="font-semibold text-gray-900">Danh mục</div>
                <div class="text-xs text-gray-600">Quản lý danh mục</div>
              </div>
              <ArrowRight class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </router-link>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Revenue Chart -->
        <div class="card-gradient animate-fade-in-up" style="animation-delay: 0.7s;">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold text-gray-900">Doanh thu 7 ngày</h3>
              <p class="text-sm text-gray-600">Biểu đồ theo ngày</p>
            </div>
            <select class="input-field !py-2 !px-3 text-sm w-auto">
              <option>7 ngày</option>
              <option>30 ngày</option>
              <option>90 ngày</option>
            </select>
          </div>
          <canvas ref="revenueChart" class="w-full h-64"></canvas>
        </div>

        <!-- Top Products -->
        <div class="card-gradient animate-fade-in-up" style="animation-delay: 0.8s;">
          <h3 class="text-xl font-bold text-gray-900 mb-6">Sản phẩm bán chạy</h3>
          <div class="space-y-4">
            <div v-for="(product, index) in topProducts" :key="index" 
              class="flex items-center gap-4 p-3 bg-white/60 backdrop-blur-sm rounded-2xl hover:shadow-lg transition-all duration-300">
              <div class="text-2xl font-black gradient-text">{{ index + 1 }}</div>
              <img :src="product.image" class="w-12 h-12 rounded-xl object-cover" />
              <div class="flex-1">
                <div class="font-semibold text-gray-900 text-sm">{{ product.name }}</div>
                <div class="text-xs text-gray-600">{{ product.sold }} đã bán</div>
              </div>
              <div class="text-right">
                <div class="font-bold gradient-text">{{ product.revenue }}</div>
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
  DollarSign, ShoppingBag, Users, Package, TrendingUp, 
  Sparkles, Brain, Target, AlertTriangle, Zap, ArrowRight,
  Download, Layers
} from 'lucide-vue-next';
import Chart from 'chart.js/auto';

const stats = ref({
  revenue: '125.5M',
  orders: '1,234',
  pending: 45,
  customers: '10,567',
  products: '2,456'
});

const aiInsights = ref([]);
const generatingInsights = ref(false);

const topProducts = ref([
  { name: 'iPhone 15 Pro Max', sold: 456, revenue: '520M', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=100&h=100&fit=crop' },
  { name: 'Samsung Galaxy S24', sold: 389, revenue: '412M', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=100&h=100&fit=crop' },
  { name: 'MacBook Pro M3', sold: 267, revenue: '856M', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop' },
  { name: 'AirPods Pro 2', sold: 534, revenue: '124M', image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=100&h=100&fit=crop' }
]);

const revenueChart = ref(null);

const generateAIInsights = async () => {
  generatingInsights.value = true;
  
  // Simulate AI analysis
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  aiInsights.value = [
    {
      type: 'trend',
      title: 'Xu hướng tăng trưởng mạnh',
      description: 'Doanh thu tăng 12.5% so với tháng trước, chủ yếu từ phân khúc điện thoại cao cấp.',
      impact: 'High Impact',
      confidence: '95% confidence'
    },
    {
      type: 'opportunity',
      title: 'Cơ hội mở rộng',
      description: 'Nhu cầu về phụ kiện công nghệ tăng 45%. Nên tăng cường kho hàng trong 2 tuần tới.',
      impact: 'Medium Impact',
      confidence: '87% confidence'
    },
    {
      type: 'warning',
      title: 'Cảnh báo tồn kho',
      description: '15 sản phẩm có nguy cơ hết hàng trong 3 ngày tới. Cần đặt hàng bổ sung ngay.',
      impact: 'High Priority',
      confidence: '92% confidence'
    },
    {
      type: 'prediction',
      title: 'Dự đoán doanh thu',
      description: 'AI dự đoán doanh thu tháng tới sẽ đạt 145M VNĐ (+15.5%) dựa trên xu hướng hiện tại.',
      impact: 'Prediction',
      confidence: '89% confidence'
    }
  ];
  
  generatingInsights.value = false;
};

onMounted(() => {
  // Initialize Revenue Chart
  if (revenueChart.value) {
    const ctx = revenueChart.value.getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
        datasets: [{
          label: 'Doanh thu (M VNĐ)',
          data: [12, 19, 15, 25, 22, 30, 28],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: 'white',
          pointBorderColor: 'rgb(59, 130, 246)',
          pointBorderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }
});
</script>