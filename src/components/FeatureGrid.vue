<script setup lang="ts">
import { features } from "../data/features";
</script>

<template>
  <ul class="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
    <li
      v-for="feature in features"
      :key="feature.title"
      class="bg-bg p-6 transition-colors hover:bg-surface"
    >
      <h3 class="text-base">{{ feature.title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-subtle">{{ feature.body }}</p>
    </li>
  </ul>
</template>
