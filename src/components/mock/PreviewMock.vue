<!-- Mirrors PreviewCard in macos/Yard/Preview/FloatingPreviewController.swift: a 224 × 150 pt card,
     the capture fitted over a blurred copy of itself, actions shown while the pointer is over it.
     Sized in em (1em = 10 pt in the app), so a parent's font-size scales the whole card. -->
<script setup lang="ts">
withDefaults(defineProps<{
  /** Pointer over the card: dim the image and show the actions. */
  hovered?: boolean;
  /** Pixel size shown in the corner at rest, e.g. "2880 × 1620". */
  sizeLabel?: string;
  /** Time left before the card closes, 0–1. */
  progress?: number;
  copied?: boolean;
}>(), { hovered: false, sizeLabel: "2880 × 1620", progress: 0.62, copied: false });
</script>

<template>
  <div class="mock-preview" :class="{ 'is-hovered': hovered }" role="img" :aria-label="hovered ? 'A Yard capture preview with Copy, Save, Dismiss, and Delete showing, and a hint to click to edit' : 'A Yard capture preview'">
    <div class="mp-fill" aria-hidden="true"><slot><img src="../../assets/mock/capture-photo.jpg" alt="" width="1600" height="900" /></slot></div>
    <div class="mp-fit" aria-hidden="true"><slot><img src="../../assets/mock/capture-photo.jpg" alt="" width="1600" height="900" /></slot></div>
    <div class="mp-dim" aria-hidden="true"></div>
    <span class="mp-size" aria-hidden="true">{{ sizeLabel }}</span>
    <div class="mp-actions" aria-hidden="true">
      <span class="mp-pill">
        <svg v-if="copied" viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-7" /></svg>
        <svg v-else viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>
        {{ copied ? "Copied" : "Copy" }}
      </span>
      <span class="mp-pill"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save</span>
      <span class="mp-corner mp-close"><svg viewBox="0 0 16 16"><path d="m4.5 4.5 7 7m0-7-7 7" /></svg></span>
      <span class="mp-corner mp-delete"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.6a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9L12 4M6.6 6.5v5.5M9.4 6.5v5.5" /></svg></span>
      <span class="mp-hint" data-target="edit">Click to edit</span>
    </div>
    <span v-if="progress > 0" class="mp-progress" :style="{ width: `${progress * 100}%` }" aria-hidden="true"></span>
  </div>
</template>
