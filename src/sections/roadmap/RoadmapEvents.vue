<script setup lang="ts">
import type { RoadmapEvent } from '@/stores/roadmap';

const props = defineProps<{
  events: RoadmapEvent[],
  summary: string
}>();

// format ISO dates
const formatDate = (dateStr: string) => {
    if(dateStr.includes('TBD')) return { month: 'TBD', day: ''};
    const date = new Date(dateStr);
    return {
        month: date.toLocaleString('default', { month: 'short' }),
        day: date.getDate()
    }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 mt-8 relative min-h-[500px] overflow-x-hidden">

    <div class="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200 md:-translate-x-1/2"></div>

    <div class="flex flex-col items-center mb-16 relative z-10">
      <p class="mt-4 text-slate-500 text-center max-w-md text-sm bg-slate-50 px-4 py-1 rounded-full border border-slate-100 shadow-sm">
        {{ summary }}
      </p>
    </div>

    <div class="space-y-12 md:space-y-16 pb-24">
      <div
        v-for="(event, i) in events"
        :key="event.id"
        class="relative flex flex-col md:flex-row items-center md:justify-between gap-6 md:gap-8 group"
      >
        <div
          class="absolute left-6 md:left-1/2 w-5 h-5 rounded-full border-4 border-white shadow-md md:-translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-125"
          :class="{
            'bg-[#5D2CDE]': event.status === 'completed',
            'bg-green-500 animate-pulse': event.status === 'upcoming',
            'bg-white border-slate-300': event.status === 'planned',
          }"
        ></div>

        <div
          class="ml-14 md:ml-0 flex-1 md:w-[45%] md:flex-none"
          :class="i % 2 === 0 ? 'md:order-1' : 'md:order-3'"
        >
          <div
            class="relative p-5 md:p-6 rounded-3xl transition duration-300 group-hover:-translate-y-1"
            :class="event.status === 'planned' ? 'bg-slate-50 border-2 border-dashed border-slate-300 opacity-80' : 'bg-white border border-slate-100 shadow-sm hover:shadow-xl'"
          >
            <div v-if="event.status === 'upcoming'" class="absolute -top-3 -right-3 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm z-20">
              Next Event
            </div>

            <div class="flex justify-between items-start mb-3">
              <div class="text-3xl filter grayscale group-hover:grayscale-0 transition">{{ event.image }}</div>
              <div class="text-right">
                <div class="font-display font-bold text-slate-900 text-base md:text-lg leading-tight">
                  {{ formatDate(event.date).month }} {{ formatDate(event.date).day }}
                </div>
                <div class="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-wide mt-1">{{ event.location }}</div>
              </div>
            </div>

            <h3 class="font-display text-lg md:text-xl font-bold text-slate-900 mb-2 leading-tight">{{ event.title }}</h3>
            <p class="text-sm leading-relaxed mb-4 text-slate-600 line-clamp-3 md:line-clamp-none">{{ event.desc }}</p>

            <div class="flex flex-wrap gap-2">
              <span v-for="tag in event.tags" :key="tag" class="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase rounded-md">#{{ tag }}</span>
            </div>
          </div>
        </div>

        <div class="hidden md:block w-[45%] md:order-2"></div>
      </div>
    </div>
  </div>
</template>
