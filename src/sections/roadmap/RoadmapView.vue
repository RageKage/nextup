<script setup lang="ts">
import { useRoadmapStore } from "@/stores/roadmap";
import { storeToRefs } from "pinia";
import RoadmapEvents from '@/sections/roadmap/RoadmapEvents.vue';

const store = useRoadmapStore();

const { activeYear, currentYearData, availableYears, intro } = storeToRefs(store);

const selectYear = (year: number) => {
  store.setActiveYear(year);
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 pb-32">

    <section class="bg-white pt-32 pb-16 border-b border-slate-200">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-start">

          <div class="space-y-6">
            <div class="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
              About The Project
            </div>
            <h1 class="font-display text-4xl md:text-5xl font-bold text-slate-900">
              {{ intro.story.title }}
            </h1>
            <p class="text-lg text-slate-600 leading-relaxed">
              {{ intro.story.text }}
            </p>
            <div class="flex gap-8 pt-4">
              <div v-for="stat in intro.stats" :key="stat.label">
                <div class="font-display text-3xl font-bold text-[#5D2CDE]">{{ stat.value }}</div>
                <div class="text-xs text-slate-400 font-bold uppercase">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <div class="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden">
            <div class="absolute -top-10 -right-10 w-32 h-32 bg-[#00BFA5]/10 rounded-full blur-2xl"></div>

            <h2 class="font-display text-2xl font-bold text-slate-900 mb-2">
              {{ intro.funding.title }}
            </h2>
            <p class="text-slate-600 text-sm mb-6">{{ intro.funding.text }}</p>

            <div class="space-y-4">
              <div v-for="item in intro.funding.breakdown" :key="item.label" class="space-y-1">
                <div class="flex justify-between text-sm font-bold text-slate-700">
                  <span>{{ item.label }}</span>
                  <span>{{ item.amount }}</span>
                </div>
                <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div class="h-full bg-[#5D2CDE]" :style="{ width: item.percent + '%' }"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <div class="sticky top-4 z-40 py-4 flex justify-center">
      <div class="bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg shadow-purple-900/5 rounded-full p-1.5 flex gap-2">
        <button
          v-for="year in availableYears"
          :key="year"
          @click="selectYear(year)"
          class="px-6 py-2 rounded-full text-sm font-bold transition-all duration-300"
          :class="activeYear === year ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'"
        >
          {{ year }}
        </button>
      </div>
    </div>

    <Transition name="fade" mode="out-in">
        <div v-if="currentYearData" :key="activeYear">

            <div class="text-center mt-12 mb-4">
                 <span class="bg-white border-4 border-slate-50 text-slate-900 px-8 py-3 rounded-2xl font-display font-bold text-2xl shadow-sm">
                    {{ currentYearData.year }}
                  </span>
            </div>

            <RoadmapEvents
                :events="currentYearData.events"
                :summary="currentYearData.summary"
            />
        </div>
    </Transition>

  </div>
</template>

<style scoped>
/* Simple Fade Animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
