<script setup>
import { RouterView } from 'vue-router'
// import Footer from '@/components/Footer.vue'
</script>

<template>
  <div class="app-root bg-gray-50 min-h-screen">
    <RouterView />
    <!-- <Footer /> -->
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0px !important;
  padding: 0px !important;
}
</style>

<style>
.app-root {
  font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
}
</style>
