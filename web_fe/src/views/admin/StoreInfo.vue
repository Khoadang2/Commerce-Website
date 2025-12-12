<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Quản lý thông tin cửa hàng</h1>
      <p class="text-gray-600">Cập nhật thông tin, địa chỉ và giờ hoạt động của cửa hàng</p>
    </div>

    <!-- Store Information -->
    <div class="card">
      <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <Store class="w-5 h-5 mr-2 text-primary-600" />
        Thông tin cơ bản
      </h3>
      
      <form @submit.prevent="updateStoreInfo" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tên cửa hàng *
            </label>
            <input
              v-model="storeInfo.name"
              type="text"
              required
              class="input-field"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email liên hệ *
            </label>
            <input
              v-model="storeInfo.email"
              type="email"
              required
              class="input-field"
            />
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Số điện thoại *
            </label>
            <input
              v-model="storeInfo.phone"
              type="tel"
              required
              class="input-field"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Website
            </label>
            <input
              v-model="storeInfo.website"
              type="url"
              class="input-field"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Mô tả cửa hàng
          </label>
          <textarea
            v-model="storeInfo.description"
            rows="4"
            class="input-field"
          ></textarea>
        </div>

        <button type="submit" :disabled="saving" class="btn-primary">
          <Save class="w-5 h-5 inline mr-2" />
          {{ saving ? 'Đang lưu...' : 'Lưu thay đổi' }}
        </button>
      </form>
    </div>

    <!-- Store Locations -->
    <div class="card">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-bold text-gray-900 flex items-center">
          <MapPin class="w-5 h-5 mr-2 text-primary-600" />
          Địa chỉ cửa hàng
        </h3>
        <button @click="addLocation" class="btn-secondary py-2 px-4">
          <Plus class="w-4 h-4 inline mr-2" />
          Thêm địa chỉ
        </button>
      </div>

      <div class="space-y-4">
        <div 
          v-for="(location, index) in storeInfo.locations" 
          :key="index"
          class="p-4 bg-gray-50 rounded-xl border-2 border-gray-200"
        >
          <div class="flex items-start justify-between mb-3">
            <h4 class="font-bold text-gray-900">
              {{ location.name || `Chi nhánh ${index + 1}` }}
            </h4>
            <button 
              @click="removeLocation(index)"
              class="text-red-600 hover:text-red-700"
            >
              <Trash2 class="w-5 h-5" />
            </button>
          </div>

          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Tên chi nhánh
              </label>
              <input
                v-model="location.name"
                type="text"
                class="input-field"
                placeholder="Ví dụ: Chi nhánh TP.HCM"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại
              </label>
              <input
                v-model="location.phone"
                type="tel"
                class="input-field"
              />
            </div>
          </div>

          <div class="mt-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ đầy đủ
            </label>
            <textarea
              v-model="location.address"
              rows="2"
              class="input-field"
            ></textarea>
          </div>

          <div class="mt-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Google Maps Embed URL
            </label>
            <input
              v-model="location.map_url"
              type="url"
              class="input-field"
              placeholder="https://www.google.com/maps/embed?pb=..."
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Opening Hours -->
    <div class="card">
      <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <Clock class="w-5 h-5 mr-2 text-primary-600" />
        Giờ mở cửa
      </h3>

      <div class="space-y-3">
        <div 
          v-for="(hours, day) in storeInfo.openingHours" 
          :key="day"
          class="flex items-center gap-4 p-3 bg-gray-50 rounded-xl"
        >
          <div class="w-32">
            <p class="font-medium text-gray-900">{{ getDayName(day) }}</p>
          </div>
          
          <div class="flex items-center gap-2 flex-1">
            <input
              v-model="hours.open"
              type="time"
              class="input-field"
            />
            <span class="text-gray-600">đến</span>
            <input
              v-model="hours.close"
              type="time"
              class="input-field"
            />
          </div>

          <label class="flex items-center gap-2">
            <input
              v-model="hours.closed"
              type="checkbox"
              class="w-5 h-5 text-primary-600 rounded"
            />
            <span class="text-sm text-gray-700">Đóng cửa</span>
          </label>
        </div>
      </div>
    </div>

    <!-- Social Media -->
    <div class="card">
      <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <Share2 class="w-5 h-5 mr-2 text-primary-600" />
        Mạng xã hội
      </h3>

      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Facebook
          </label>
          <input
            v-model="storeInfo.social.facebook"
            type="url"
            class="input-field"
            placeholder="https://facebook.com/..."
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Instagram
          </label>
          <input
            v-model="storeInfo.social.instagram"
            type="url"
            class="input-field"
            placeholder="https://instagram.com/..."
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Twitter
          </label>
          <input
            v-model="storeInfo.social.twitter"
            type="url"
            class="input-field"
            placeholder="https://twitter.com/..."
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            YouTube
          </label>
          <input
            v-model="storeInfo.social.youtube"
            type="url"
            class="input-field"
            placeholder="https://youtube.com/..."
          />
        </div>
      </div>
    </div>

    <!-- Save All Button -->
    <div class="card bg-primary-50 border-2 border-primary-200">
      <div class="flex items-center justify-between">
        <div>
          <h4 class="font-bold text-gray-900 mb-1">Lưu tất cả thay đổi</h4>
          <p class="text-sm text-gray-600">Đảm bảo lưu sau khi chỉnh sửa</p>
        </div>
        <button @click="saveAll" :disabled="saving" class="btn-primary px-8">
          <Save class="w-5 h-5 inline mr-2" />
          {{ saving ? 'Đang lưu...' : 'Lưu tất cả' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Store, MapPin, Clock, Share2, Save, Plus, Trash2 } from 'lucide-vue-next';

const storeInfo = ref({
  name: 'ShopVN',
  email: 'contact@shopvn.com',
  phone: '028 1234 5678',
  website: 'https://shopvn.com',
  description: 'Nền tảng mua sắm trực tuyến hàng đầu Việt Nam với công nghệ AI',
  locations: [
    {
      name: 'Cửa hàng chính - TP.HCM',
      address: '123 Lê Lợi, Phường Bến Nghé, Quận 1, TP.HCM',
      phone: '028 1234 5678',
      map_url: 'https://www.google.com/maps/embed?pb=...'
    }
  ],
  openingHours: {
    monday: { open: '08:00', close: '22:00', closed: false },
    tuesday: { open: '08:00', close: '22:00', closed: false },
    wednesday: { open: '08:00', close: '22:00', closed: false },
    thursday: { open: '08:00', close: '22:00', closed: false },
    friday: { open: '08:00', close: '22:00', closed: false },
    saturday: { open: '09:00', close: '23:00', closed: false },
    sunday: { open: '09:00', close: '23:00', closed: false }
  },
  social: {
    facebook: 'https://facebook.com/shopvn',
    instagram: 'https://instagram.com/shopvn',
    twitter: 'https://twitter.com/shopvn',
    youtube: 'https://youtube.com/@shopvn'
  }
});

const saving = ref(false);

const getDayName = (day) => {
  const days = {
    monday: 'Thứ 2',
    tuesday: 'Thứ 3',
    wednesday: 'Thứ 4',
    thursday: 'Thứ 5',
    friday: 'Thứ 6',
    saturday: 'Thứ 7',
    sunday: 'Chủ nhật'
  };
  return days[day];
};

const addLocation = () => {
  storeInfo.value.locations.push({
    name: '',
    address: '',
    phone: '',
    map_url: ''
  });
};

const removeLocation = (index) => {
  if (confirm('Bạn có chắc muốn xóa địa chỉ này?')) {
    storeInfo.value.locations.splice(index, 1);
  }
};

const updateStoreInfo = async () => {
  saving.value = true;
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('✅ Cập nhật thông tin cửa hàng thành công!');
  } catch (error) {
    alert('❌ Có lỗi xảy ra!');
  } finally {
    saving.value = false;
  }
};

const saveAll = async () => {
  saving.value = true;
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('✅ Lưu tất cả thông tin thành công!');
  } catch (error) {
    alert('❌ Có lỗi xảy ra!');
  } finally {
    saving.value = false;
  }
};
</script>