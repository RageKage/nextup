<script setup lang="ts">
const email = "contactnextup.official@gmail.com"
</script>

<template>
  <section id="mission" class="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">

    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
      <div class="absolute top-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] mix-blend-multiply animate-blob"></div>
      <div class="absolute top-40 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-20 left-1/2 w-96 h-96 bg-orange-300/20 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-4000"></div>
    </div>

    <div class="relative max-w-5xl mx-auto px-4 text-center z-10">

      <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 shadow-sm mb-8 transition hover:scale-105 cursor-default">
        <span class="relative flex h-3 w-3">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span class="text-xs font-bold text-slate-600 uppercase tracking-widest">Minneapolis • St. Paul</span>
      </div>

      <h1 class="font-display text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight mb-8 leading-[1.1]">
        Spaces to <br class="hidden md:block" />
        <span class="relative whitespace-nowrap text-[#5D2CDE]">
          <svg aria-hidden="true" viewBox="0 0 418 42" class="absolute top-2/3 left-0 h-[0.58em] w-full fill-purple-300/50" preserveAspectRatio="none">
            <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C61.847 13.69 45.751 16.488 34.628 20.301c-6.78 2.325-24.636 9.389-32.96 15.018C-2.457 38.163.784 41.517 5.756 41.67c13.208.406 82.355-3.328 171.144-8.868 62.008-3.868 127.31-9.982 173.804-12.018s83.792-2.583 67.202-6.953c-15.344-4.04-164.71-10.87-214.535-12.915Z" />
          </svg>
          <span class="relative">Just Be.</span>
        </span>
      </h1>

      <p class="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
        We organize pop-up events in parks, plazas, and public spaces.
        <span class="text-slate-900 font-bold">No memberships. No entry fees. No agenda.</span>
        Just show up and exist.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <RouterLink
          to="/roadmap"
          class="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-[#5D2CDE] transition-all shadow-xl shadow-slate-900/10 hover:shadow-purple-900/20 hover:-translate-y-1"
        >
          View The Roadmap
        </RouterLink>
        <a
          :href="'mailto:' + email"
          class="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-bold text-lg hover:border-slate-300 hover:bg-slate-50 transition-all hover:-translate-y-1"
        >
          Partner With Us
        </a>
      </div>

      <!-- <div class="mt-12 flex items-center justify-center gap-4 text-sm font-semibold text-slate-400">
        <div class="flex -space-x-3">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 border-2 border-white"></div>
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-green-400 border-2 border-white"></div>
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-400 border-2 border-white"></div>
        </div>
        <span>Joined by 10+ locals</span>
      </div> -->

    </div>
  </section>
</template>

<style scoped>
/*  Blob Animation */
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
.animate-blob {
  animation: blob 7s infinite;
}
.animation-delay-2000 {
  animation-delay: 2s;
}
.animation-delay-4000 {
  animation-delay: 4s;
}
</style>
