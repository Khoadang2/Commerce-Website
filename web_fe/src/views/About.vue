<template>
  <div class="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
    <!-- Hero Section -->
    <section class="relative py-24 overflow-hidden">
      <div class="absolute inset-0">
        <div class="absolute top-20 left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
        <div class="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float" style="animation-delay: 1s;"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center animate-fade-in-down">
          <span class="inline-block px-5 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 rounded-full text-sm font-bold mb-6 border-2 border-blue-200">
            Về chúng tôi
          </span>
          <h1 class="text-5xl md:text-7xl font-black text-gray-900 mb-6">
            Câu chuyện của <span class="gradient-text">ShopVN</span>
          </h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Chúng tôi là nền tảng mua sắm trực tuyến hàng đầu, 
            mang đến trải nghiệm mua sắm thông minh với công nghệ AI tiên tiến.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Mission Card -->
          <div class="group animate-fade-in-up" style="animation-delay: 0.1s;">
            <div class="card-gradient h-full">
              <div class="relative mb-6">
                <div class="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Target class="w-10 h-10 text-white" />
                </div>
              </div>
              <h2 class="text-3xl font-black text-gray-900 mb-4">Sứ mệnh</h2>
              <p class="text-gray-700 leading-relaxed text-lg">
                Mang đến trải nghiệm mua sắm tuyệt vời nhất cho khách hàng thông qua 
                công nghệ AI, giúp mọi người dễ dàng tìm kiếm và mua sắm những sản phẩm 
                chất lượng với giá tốt nhất.
              </p>
            </div>
          </div>

          <!-- Vision Card -->
          <div class="group animate-fade-in-up" style="animation-delay: 0.2s;">
            <div class="card-gradient h-full">
              <div class="relative mb-6">
                <div class="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Eye class="w-10 h-10 text-white" />
                </div>
              </div>
              <h2 class="text-3xl font-black text-gray-900 mb-4">Tầm nhìn</h2>
              <p class="text-gray-700 leading-relaxed text-lg">
                Trở thành nền tảng thương mại điện tử thông minh hàng đầu Việt Nam, 
                nơi công nghệ AI và con người kết hợp hoàn hảo để tạo ra giá trị 
                vượt trội cho khách hàng.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 animate-fade-in-up">
          <span class="inline-block px-5 py-2 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-600 rounded-full text-sm font-bold mb-4 border-2 border-emerald-200">
            Giá trị cốt lõi
          </span>
          <h2 class="text-4xl md:text-5xl font-black text-gray-900">
            Những gì chúng tôi tin tưởng
          </h2>
        </div>
        
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Value 1 -->
          <div class="group animate-fade-in-up" style="animation-delay: 0.1s;">
            <div class="card card-hover text-center h-full">
              <div class="relative mb-6 inline-block">
                <div class="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <Heart class="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 class="text-2xl font-black text-gray-900 mb-3">Khách hàng là trung tâm</h3>
              <p class="text-gray-600 leading-relaxed">
                Mọi quyết định của chúng tôi đều hướng đến lợi ích và sự hài lòng của khách hàng
              </p>
            </div>
          </div>

          <!-- Value 2 -->
          <div class="group animate-fade-in-up" style="animation-delay: 0.2s;">
            <div class="card card-hover text-center h-full">
              <div class="relative mb-6 inline-block">
                <div class="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center mx-auto shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <Sparkles class="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 class="text-2xl font-black text-gray-900 mb-3">Đổi mới sáng tạo</h3>
              <p class="text-gray-600 leading-relaxed">
                Không ngừng ứng dụng công nghệ mới để cải thiện trải nghiệm mua sắm
              </p>
            </div>
          </div>

          <!-- Value 3 -->
          <div class="group animate-fade-in-up" style="animation-delay: 0.3s;">
            <div class="card card-hover text-center h-full">
              <div class="relative mb-6 inline-block">
                <div class="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <Shield class="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 class="text-2xl font-black text-gray-900 mb-3">Uy tín & Chất lượng</h3>
              <p class="text-gray-600 leading-relaxed">
                Cam kết cung cấp sản phẩm chính hãng, dịch vụ chuyên nghiệp và đáng tin cậy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Story -->
    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="card-gradient animate-fade-in-up">
          <div class="text-center mb-8">
            <span class="inline-block px-5 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 rounded-full text-sm font-bold mb-4 border-2 border-purple-200">
              Câu chuyện
            </span>
            <h2 class="text-4xl font-black text-gray-900">
              Hành trình của chúng tôi
            </h2>
          </div>
          <div class="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              Được thành lập vào năm 2024, ShopVN ra đời với mong muốn mang đến 
              một trải nghiệm mua sắm trực tuyến hoàn toàn mới, kết hợp giữa 
              công nghệ AI tiên tiến và dịch vụ khách hàng tận tâm.
            </p>
            <p>
              Chúng tôi nhận thấy rằng việc mua sắm trực tuyến đôi khi gây khó khăn 
              cho người dùng trong việc tìm kiếm sản phẩm phù hợp. Vì vậy, chúng tôi 
              đã phát triển hệ thống gợi ý thông minh dựa trên AI, giúp khách hàng 
              dễ dàng khám phá những sản phẩm họ thực sự cần.
            </p>
            <p>
              Với đội ngũ chuyên nghiệp và tâm huyết, chúng tôi không ngừng nỗ lực 
              để hoàn thiện dịch vụ, mở rộng danh mục sản phẩm và nâng cao chất 
              lượng phục vụ khách hàng.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 animate-fade-in-up">
          <span class="inline-block px-5 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-600 rounded-full text-sm font-bold mb-4 border-2 border-blue-200">
            Đội ngũ
          </span>
          <h2 class="text-4xl md:text-5xl font-black text-gray-900">
            Gặp gỡ đội ngũ của chúng tôi
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(member, index) in teamMembers" :key="member.name" 
            class="group animate-fade-in-up"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="card text-center card-hover">
              <div class="relative mb-6 inline-block">
                <div class="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div class="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-xl transform group-hover:scale-110 transition-all duration-300">
                  <User class="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 class="text-xl font-black text-gray-900 mb-2">{{ member.name }}</h3>
              <p class="text-sm font-bold text-blue-600 mb-3">{{ member.role }}</p>
              <p class="text-sm text-gray-600 leading-relaxed">{{ member.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 40px 40px;"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div class="animate-fade-in-up" style="animation-delay: 0.1s;">
            <div class="text-5xl md:text-6xl font-black mb-3">10K+</div>
            <p class="text-blue-100 text-lg font-semibold">Khách hàng hài lòng</p>
          </div>
          <div class="animate-fade-in-up" style="animation-delay: 0.2s;">
            <div class="text-5xl md:text-6xl font-black mb-3">50K+</div>
            <p class="text-blue-100 text-lg font-semibold">Sản phẩm</p>
          </div>
          <div class="animate-fade-in-up" style="animation-delay: 0.3s;">
            <div class="text-5xl md:text-6xl font-black mb-3">100K+</div>
            <p class="text-blue-100 text-lg font-semibold">Đơn hàng thành công</p>
          </div>
          <div class="animate-fade-in-up" style="animation-delay: 0.4s;">
            <div class="text-5xl md:text-6xl font-black mb-3">99%</div>
            <p class="text-blue-100 text-lg font-semibold">Đánh giá tích cực</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-24 bg-white">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <div class="animate-fade-in-up">
          <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            Liên hệ với chúng tôi
          </h2>
          <p class="text-xl text-gray-600 mb-10">
            Có câu hỏi? Chúng tôi luôn sẵn sàng hỗ trợ bạn! 💬
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <router-link to="/store-location" class="btn-primary group">
              <MapPin class="w-5 h-5 mr-2 group-hover:bounce transition-transform" />
              Vị trí cửa hàng
            </router-link>
            <a href="mailto:support@shopvn.com" class="btn-secondary group">
              <Mail class="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Email: support@shopvn.com
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { Target, Eye, Heart, Sparkles, Shield, User, MapPin, Mail } from 'lucide-vue-next';

const teamMembers = [
  {
    name: 'Nguyễn Văn A',
    role: 'CEO & Founder',
    description: 'Visionary leader với 10+ năm kinh nghiệm trong thương mại điện tử'
  },
  {
    name: 'Trần Thị B',
    role: 'CTO',
    description: 'Chuyên gia công nghệ AI & Machine Learning hàng đầu'
  },
  {
    name: 'Lê Văn C',
    role: 'Head of Marketing',
    description: 'Chiến lược gia marketing sáng tạo với nhiều chiến dịch thành công'
  },
  {
    name: 'Phạm Thị D',
    role: 'Customer Success',
    description: 'Đảm bảo trải nghiệm khách hàng hoàn hảo với dịch vụ tận tâm'
  }
];
</script>