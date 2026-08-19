<script setup lang="ts">
import { shortcuts } from "../data/shortcuts";
</script>

<template>
  <dl class="overflow-hidden rounded-xl border border-line">
    <div
      v-for="(shortcut, index) in shortcuts"
      :key="shortcut.label"
      class="flex items-center justify-between gap-6 px-5 py-3.5"
      :class="index > 0 && 'border-t border-line-soft'"
    >
      <dt class="text-sm text-subtle">{{ shortcut.label }}</dt>
      <dd class="flex flex-none gap-1">
        <kbd
          v-for="key in shortcut.keys"
          :key="key"
          class="rounded-md border border-line bg-surface px-2 py-1 font-mono text-xs text-text"
          >{{ key }}</kbd
        >
      </dd>
    </div>
  </dl>
</template>
