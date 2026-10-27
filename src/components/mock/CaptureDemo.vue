<script setup lang="ts">
// Mirrors the selection overlays in macos/Yard/Capture/CaptureSelectionCoordinator.swift.
import MacDesktop from "./MacDesktop.vue";

defineProps<{ mode: "area" | "window" | "display" }>();
</script>

<template>
  <div class="capture-demo" :data-mode="mode" role="img" :aria-label="`Yard's ${mode} capture overlay on a Mac desktop`">
    <MacDesktop />

    <div class="cd-overlay" aria-hidden="true">
      <div v-if="mode === 'display'" class="cd-display-label">Built-in Retina Display<br />3024 × 1964</div>
      <div v-else class="cd-highlight"><span class="cd-label">{{ mode === "area" ? "1280 × 720" : "Pictures" }}</span></div>
    </div>

    <svg v-if="mode === 'area'" class="cd-cursor cd-crosshair" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1v18M1 10h18" /></svg>
    <svg v-else-if="mode === 'window'" class="cd-cursor cd-hand" viewBox="0 0 24 28" aria-hidden="true"><path d="M8 13V4.5a1.6 1.6 0 0 1 3.2 0V12m0-1.5a1.6 1.6 0 0 1 3.2 0V12m0-.5a1.6 1.6 0 0 1 3.2 0V13m0-.5a1.6 1.6 0 0 1 3.2 0V18c0 4-2.6 7-6.6 7h-1.2c-2.4 0-4-1-5.3-3L3.4 17a1.6 1.6 0 0 1 2.6-1.8L8 18" /></svg>
    <svg v-else class="cd-cursor cd-arrow" viewBox="0 0 28 34" aria-hidden="true"><path d="M3 2.5v24l6.3-6.1 4 9.6 4-1.8-4-9.4h8.8L3 2.5Z" /></svg>
  </div>
</template>
