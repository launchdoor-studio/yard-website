<script setup lang="ts">
import { computed, ref } from "vue";
import { shortcutsByPlatform, type ShortcutPlatform } from "../data/shortcuts";

const detectPlatform = (): ShortcutPlatform =>
  /Mac|iPhone|iPad|iPod/.test(`${navigator.platform} ${navigator.userAgent}`)
    ? "macos"
    : "linux";

const platform = ref<ShortcutPlatform>(detectPlatform());
const shortcuts = computed(() => shortcutsByPlatform[platform.value]);
</script>

<template>
  <div>
    <div class="mb-4 flex gap-2 text-xs">
      <button
        type="button"
        class="rounded-md border px-3 py-1.5"
        :class="
          platform === 'macos'
            ? 'border-accent bg-accent text-on-accent'
            : 'border-line text-subtle hover:bg-hover'
        "
        @click="platform = 'macos'"
      >
        macOS
      </button>
      <button
        type="button"
        class="rounded-md border px-3 py-1.5"
        :class="
          platform === 'linux'
            ? 'border-accent bg-accent text-on-accent'
            : 'border-line text-subtle hover:bg-hover'
        "
        @click="platform = 'linux'"
      >
        Linux
      </button>
    </div>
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
  </div>
</template>
