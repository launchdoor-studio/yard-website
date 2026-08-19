<script setup lang="ts">
import { themes } from "../data/themes";
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    <li
      v-for="theme in themes"
      :key="theme.id"
      class="overflow-hidden rounded-lg border border-line"
    >
      <div class="p-3" :style="{ background: theme.bg }">
        <div class="flex gap-1.5">
          <span class="h-3 w-3 rounded-full" :style="{ background: theme.accent }" />
          <span class="h-3 w-3 rounded-full" :style="{ background: theme.amber }" />
          <span class="h-3 w-3 rounded-full" :style="{ background: theme.secondary }" />
        </div>
        <p class="mt-3 truncate font-mono text-[11px]" :style="{ color: theme.text }">
          $ yard --theme
        </p>
      </div>
      <p class="truncate border-t border-line bg-surface px-3 py-2 text-xs text-subtle">
        {{ theme.name }}
      </p>
    </li>
  </ul>
</template>
