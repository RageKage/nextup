<script setup lang="ts">
import { ref, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import logoUrl from "@/assets/SVG/Asset 1.svg";

type NavLink =
  | { name: string; kind: "route"; to: string }
  | { name: string; kind: "section"; id: string };

const links: NavLink[] = [
  { name: "Mission", kind: "section", id: "mission" },
  { name: "Roadmap", kind: "route", to: "/roadmap" },
  // { name: "Join Us", kind: "section", id: "join" }, add later
];

const isOpen = ref(false);

const router = useRouter();
const route = useRoute();

function closeMenu() {
  isOpen.value = false;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  // Offset for the fixed navbar
  const y = el.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top: y, behavior: "smooth" });
}

async function go(link: NavLink) {
  closeMenu();

  if (link.kind === "route") {
    await router.push(link.to);
    return;
  }

  // section
  if (route.path !== "/") {
    await router.push("/");
    await nextTick();
  }

  // Give the DOM a beat 
  requestAnimationFrame(() => scrollToId(link.id));
}
</script>

<template>
  <nav
    class="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50
           bg-white/80 backdrop-blur-xl border border-white/40 shadow-xl shadow-purple-900/5
           rounded-full px-6 h-16 transition-all duration-300"
  >
    <div class="relative flex justify-between items-center h-full">
      <button
        type="button"
        @click="go({ name: 'Home', kind: 'route', to: '/' })"
        class="flex items-center gap-2 group z-10"
      >
        <img :src="logoUrl" alt="NextUp Logo" class="h-8 w-8 group-hover:scale-110 transition duration-300" />
        <span class="font-display font-bold text-lg text-slate-800 tracking-tight">NextUp</span>
      </button>

      <div class="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
        <button
          v-for="link in links"
          :key="link.name"
          type="button"
          @click="go(link)"
          class="text-sm font-medium text-slate-600 hover:text-[#5D2CDE] hover:font-bold transition-all"
        >
          {{ link.name }}
        </button>
      </div>

      <div class="hidden md:block z-10">
        <a
          href="mailto:contactnextup.official@gmail.com"
          class="bg-slate-900 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-[#5D2CDE]
                 transition transform hover:-translate-y-0.5 shadow-md"
        >
          Get in Touch
        </a>
      </div>

      <button @click="isOpen = true" class="md:hidden text-slate-800 p-1 z-10" aria-label="Open menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </div>
  </nav>

  <transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[60] bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8"
      @click.self="closeMenu"
    >
      <button @click="closeMenu" class="absolute top-8 right-8 text-slate-500 hover:text-red-500" aria-label="Close menu">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        v-for="link in links"
        :key="link.name"
        type="button"
        @click="go(link)"
        class="font-display text-4xl font-bold text-slate-800 hover:text-[#5D2CDE] transition"
      >
        {{ link.name }}
      </button>

      <a
        href="mailto:contactnextup.official@gmail.com"
        class="mt-6 bg-slate-900 text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-[#5D2CDE] transition"
      >
        Get in Touch
      </a>
    </div>
  </transition>
</template>
