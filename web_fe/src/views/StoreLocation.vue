<template>
  <div class="min-h-screen py-12 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8 text-center">
        Vị trí cửa hàng
      </h1>

      <!-- Store Info Cards -->
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <!-- Main Store -->
        <div class="card">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Store class="w-6 h-6 text-white" />
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-gray-900 mb-3">Cửa hàng chính</h3>
              
              <div class="space-y-3">
                <div class="flex items-start gap-3">
                  <MapPin class="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Địa chỉ</p>
                    <p class="text-gray-600">123 Lê Lợi, Phường Bến Nghé, Quận 1, TP.HCM</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Phone class="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Điện thoại</p>
                    <p class="text-gray-600">028 1234 5678</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Clock class="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Giờ mở cửa</p>
                    <p class="text-gray-600">
                      Thứ 2 - Thứ 6: 8:00 - 22:00<br>
                      Thứ 7 - CN: 9:00 - 23:00
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Mail class="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Email</p>
                    <p class="text-gray-600">contact@shopvn.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Branch Store -->
        <div class="card">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Store class="w-6 h-6 text-white" />
            </div>
            <div class="flex-1">
              <h3 class="text-xl font-bold text-gray-900 mb-3">Chi nhánh Hà Nội</h3>
              
              <div class="space-y-3">
                <div class="flex items-start gap-3">
                  <MapPin class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Địa chỉ</p>
                    <p class="text-gray-600">456 Hoàng Diệu, Quận Ba Đình, Hà Nội</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Phone class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Điện thoại</p>
                    <p class="text-gray-600">024 9876 5432</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Clock class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Giờ mở cửa</p>
                    <p class="text-gray-600">
                      Thứ 2 - Thứ 6: 8:00 - 22:00<br>
                      Thứ 7 - CN: 9:00 - 23:00
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Mail class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p class="font-medium text-gray-900">Email</p>
                    <p class="text-gray-600">hanoi@shopvn.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Map Section -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-bold text-gray-900">Bản đồ</h3>
          <div class="flex gap-2">
            <button 
              @click="selectedStore = 'main'"
              :class="['px-4 py-2 rounded-lg font-medium transition-colors', selectedStore === 'main' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
            >
              TP.HCM
            </button>
            <button 
              @click="selectedStore = 'hanoi'"
              :class="['px-4 py-2 rounded-lg font-medium transition-colors', selectedStore === 'hanoi' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
            >
              Hà Nội
            </button>
          </div>
        </div>

        <!-- Google Maps iFrame -->
        <div class="aspect-video rounded-xl overflow-hidden border-2 border-gray-200">
          <iframe
            v-if="selectedStore === 'main'"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4970579463437!2d106.69528731533426!3d10.772461192323395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4b3330bcc9%3A0xb9d5e6c7b2c84d4c!2zTMOqIEzhu6tpLCBQaMaw4budbmcgQsOobiBOZ2jDqSwgUXXhuq1uIDEsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
          <iframe
            v-else
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.9026281999664!2d105.82061031533167!3d21.033018693233367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab4cd0c66f05%3A0xea31563511af2e54!2zSG_DoG5nIERp4buHdSwgUXXhuq1uIEJhIMSQw6xuaCwgSMOgIE7hu5lp!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div class="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
          <div class="flex items-start gap-3">
            <Navigation class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p class="font-semibold text-gray-900 mb-2">Hướng dẫn đi lại</p>
              <ul class="text-sm text-gray-700 space-y-1">
                <li>🚇 Metro: Dòng 1 - Ga Bến Thành (cách 500m)</li>
                <li>🚌 Xe buýt: Tuyến 01, 03, 06, 19, 93</li>
                <li>🚗 Ô tô: Có bãi đậu xe miễn phí cho khách hàng</li>
                <li>🏍️ Xe máy: Gửi xe miễn phí</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="card mt-8">
        <h3 class="text-2xl font-bold text-gray-900 mb-6">Gửi tin nhắn cho chúng tôi</h3>
        <form @submit.prevent="sendMessage" class="space-y-4">
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Họ và tên *
              </label>
              <input
                v-model="contactForm.name"
                type="text"
                required
                class="input-field"
                placeholder="Nguyễn Văn A"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                v-model="contactForm.email"
                type="email"
                required
                class="input-field"
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Số điện thoại
            </label>
            <input
              v-model="contactForm.phone"
              type="tel"
              class="input-field"
              placeholder="0123456789"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tin nhắn *
            </label>
            <textarea
              v-model="contactForm.message"
              required
              rows="4"
              class="input-field"
              placeholder="Nhập tin nhắn của bạn..."
            ></textarea>
          </div>

          <div v-if="submitMessage" :class="['p-3 rounded-xl border', submitSuccess ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600']">
            <p class="text-sm">{{ submitMessage }}</p>
          </div>

          <button
            type="submit"
            :disabled="sending"
            class="btn-primary"
          >
            <Send class="w-5 h-5 inline mr-2" />
            {{ sending ? 'Đang gửi...' : 'Gửi tin nhắn' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Store, MapPin, Phone, Clock, Mail, Navigation, Send } from 'lucide-vue-next';

const selectedStore = ref('main');

const contactForm = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const sending = ref(false);
const submitMessage = ref('');
const submitSuccess = ref(false);

const sendMessage = async () => {
  sending.value = true;
  submitMessage.value = '';
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    submitMessage.value = '✅ Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.';
    submitSuccess.value = true;
    
    // Reset form
    contactForm.value = {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
  } catch (error) {
    submitMessage.value = '❌ Có lỗi xảy ra. Vui lòng thử lại!';
    submitSuccess.value = false;
  } finally {
    sending.value = false;
  }
};
</script>