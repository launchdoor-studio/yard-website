<script setup lang="ts">
import { onMounted, ref } from "vue";

const theme = ref<"light" | "dark">("dark");

onMounted(() => {
  theme.value = (document.documentElement.dataset.theme as "light" | "dark") ?? "dark";
});

function toggle() {
  theme.value = theme.value === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme.value;
  localStorage.setItem("yard-site-theme", theme.value);
}
</script>

<template>
  <button
    class="rounded-md border border-line p-2 text-subtle transition-colors hover:bg-hover hover:text-text"
    type="button"
    :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`"
    @click="toggle"
  >
    <!-- Inline SVG rather than an emoji glyph, which does not render consistently. -->
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <template v-if="theme === 'dark'">
        <circle cx="8" cy="8" r="3.2" stroke="currentColor" stroke-width="1.4" />
        <path
          d="M8 1v1.6M8 13.4V15M15 8h-1.6M2.6 8H1M12.9 3.1l-1.1 1.1M4.2 11.8l-1.1 1.1M12.9 12.9l-1.1-1.1M4.2 4.2L3.1 3.1"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </template>
      <path
        v-else
        d="M13.5 9.6A6 6 0 0 1 6.4 2.5a6 6 0 1 0 7.1 7.1Z"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>
