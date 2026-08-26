<script setup lang="ts">
import { onMounted, ref } from "vue";
const theme = ref<"light" | "dark">("dark");
onMounted(() => { theme.value = (document.documentElement.dataset.theme as "light" | "dark") ?? "dark"; });
function toggle() { theme.value = theme.value === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = theme.value; localStorage.setItem("yard-site-theme", theme.value); }
</script>
<template><button class="theme-toggle" type="button" :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`" @click="toggle">
  <svg v-if="theme === 'dark'" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.5" /><path d="M10 2v1.5M10 16.5V18M18 10h-1.5M3.5 10H2M15.7 4.3l-1.1 1.1M5.4 14.6l-1.1 1.1M15.7 15.7l-1.1-1.1M5.4 5.4 4.3 4.3" /></svg>
  <svg v-else viewBox="0 0 20 20" aria-hidden="true"><path d="M16.8 12.2A7 7 0 0 1 7.8 3.2a7 7 0 1 0 9 9Z" /></svg>
</button></template>
