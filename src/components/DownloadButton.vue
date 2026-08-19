<script setup lang="ts">
import { release } from "../data/site";

withDefaults(defineProps<{ variant?: "primary" | "secondary" }>(), { variant: "primary" });
</script>

<template>
  <a
    :href="release.url"
    class="inline-flex items-center gap-2.5 rounded-lg px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-px"
    :class="
      variant === 'primary'
        ? 'bg-accent text-on-accent'
        : 'border border-line text-text hover:bg-hover'
    "
  >
    <span aria-hidden="true">↓</span>
    <span>Download for macOS</span>
    <span class="text-xs opacity-70">{{ release.version }}</span>
  </a>
</template>
