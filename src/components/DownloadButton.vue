<script setup lang="ts">
import { computed } from "vue";
import { linuxRelease, release } from "../data/site";

const props = withDefaults(
  defineProps<{ variant?: "primary" | "secondary"; platform?: "macos" | "linux" }>(),
  { variant: "primary" },
);

const target = computed(() => (props.platform === "linux" ? linuxRelease : release));
const label = computed(() =>
  props.platform === "linux" ? "Download for Linux" : "Download for macOS",
);
</script>

<template>
  <a
    :href="target.url"
    class="inline-flex items-center gap-2.5 rounded-lg px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-px"
    :class="
      variant === 'primary'
        ? 'bg-accent text-on-accent'
        : 'border border-line text-text hover:bg-hover'
    "
  >
    <span aria-hidden="true">↓</span>
    <span>{{ label }}</span>
    <span class="text-xs opacity-70">{{ target.version }}</span>
  </a>
</template>
