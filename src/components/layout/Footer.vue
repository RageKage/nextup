<script setup lang="ts">
import { nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import logoUrl from "@/assets/SVG/Asset 1.svg";

const router = useRouter();
const route = useRoute();

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const y = el.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top: y, behavior: "smooth" });
}

async function goToSection(id: string) {
  if (route.path !== "/") {
    await router.push("/");
    await nextTick();
  }

  requestAnimationFrame(() => scrollToId(id));
}
</script>

<template>
  <footer class="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid md:grid-cols-4 gap-12 mb-16">
        <div class="col-span-1 md:col-span-2 space-y-4">
          <div class="flex items-center gap-2">
            <img :src="logoUrl" alt="NextUp Logo" class="h-8 w-8" />
            <span class="font-display font-bold text-xl text-slate-900">NextUp</span>
          </div>
          <p class="text-slate-500 max-w-sm">
            A rotating, free activity project for young adults in the Twin Cities. We use parks,
            rinks, and libraries as our shared spaces.
          </p>
          <div
            class="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 mt-2"
          >
            📍 Based in Minneapolis / St. Paul
          </div>
        </div>

        <div>
          <h4 class="font-display font-bold text-slate-900 mb-4">Project</h4>
          <ul class="space-y-3 text-slate-500">
            <li>
              <button
                type="button"
                class="hover:text-nextup-purple transition bg-transparent border-0 p-0 text-left"
                @click="goToSection('mission')"
              >
                Our Mission
              </button>
            </li>
            <li>
              <button
                type="button"
                class="hover:text-nextup-purple transition bg-transparent border-0 p-0 text-left"
                @click="goToSection('how-it-works')"
              >
                How It Works
              </button>
            </li>
            <li>
              <button
                type="button"
                class="transition line-through bg-transparent border-0 p-0 text-left"
                @click="goToSection('join')"
              >
                Join an Event
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-display font-bold text-slate-900 mb-4">Connect</h4>
          <ul class="space-y-3">
            <li>
              <a
                href="mailto:contactnextup.official@gmail.com"
                class="flex items-center gap-2 text-slate-500 hover:text-nextup-purple transition"
              >
                <span>✉️</span> Email Us
              </a>
            </li>
            <li>
              <a
                href="https://tiktok.com/@itsnextup"
                target="_blank"
                class="flex items-center gap-2 text-slate-500 hover:text-pink-500 transition"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                  />
                </svg>
                <span>@itsnextup</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400"
      >
        <p>&copy; 2025 NextUp Twin Cities. All rights reserved.</p>
        <p>Built with Community ❤️</p>
      </div>
    </div>
  </footer>
</template>
