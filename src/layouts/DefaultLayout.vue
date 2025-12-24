<script setup lang="ts">
import { RouterView } from "vue-router";
import Navbar from "@/components/layout/Navbar.vue";
import Footer from "@/components/layout/Footer.vue";
</script>

<template>
  <Navbar />
  <main class="overflow-hidden">
    <RouterView />
  </main>
  <Footer />
</template>
