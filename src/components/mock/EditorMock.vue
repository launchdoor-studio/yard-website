<script setup lang="ts">
// Mirrors macos/Yard/Editor/EditorView.swift in the light appearance.
// Props let the demo reel drive it; the defaults are the hero's still frame.
import { computed } from "vue";

type Tool = "select" | "crop" | "arrow" | "rectangle" | "redact" | "blur" | "pixelate" | "text";
const props = withDefaults(defineProps<{ tool?: Tool; canUndo?: boolean; copied?: boolean; sizeLabel?: string }>(), {
  tool: "select",
  canUndo: false,
  copied: false,
  sizeLabel: "2,560 × 1,440 px",
});

// EditorView.toolHint, verbatim.
const hints: Record<Tool, string> = {
  select: "Select and drag annotations",
  crop: "Drag over the area to keep",
  arrow: "Drag to draw an arrow",
  rectangle: "Drag to draw a rectangle",
  redact: "Drag over anything private. It's covered with solid pixels, not blurred",
  blur: "Drag to blur. It obscures but doesn't erase, so use Redact for secrets",
  pixelate: "Drag to pixelate. It obscures but doesn't erase, so use Redact for secrets",
  text: "Click where text should begin",
};
const hint = computed(() => hints[props.tool]);

// EditorColor.palette, in order. The first is the default selection.
const palette = ["#f22e29", "#ff8c14", "#ffd11a", "#2eb857", "#247af2", "#8c47eb", "#0d0d0f", "#ffffff"];
const red = palette[0];

// Annotations in the photo's 1672 × 941 space: Medium (8 px) on a 2560 × 1440 capture.
const lineWidth = 5.2;
const arrow = { from: { x: 905, y: 300 }, to: { x: 592, y: 400 } };
const angle = Math.atan2(arrow.to.y - arrow.from.y, arrow.to.x - arrow.from.x);
const head = 24;
const spread = Math.PI / 7;
const arrowPath = [
  `M${arrow.from.x} ${arrow.from.y} L${arrow.to.x} ${arrow.to.y}`,
  `M${arrow.to.x} ${arrow.to.y} L${arrow.to.x - head * Math.cos(angle - spread)} ${arrow.to.y - head * Math.sin(angle - spread)}`,
  `M${arrow.to.x} ${arrow.to.y} L${arrow.to.x - head * Math.cos(angle + spread)} ${arrow.to.y - head * Math.sin(angle + spread)}`,
].join(" ");
</script>

<template>
  <div class="mock-editor" role="img" aria-label="Yard's Edit Screenshot window with an arrow, a box, and a text label on a lakeside photo">
    <div class="me-titlebar"><span class="me-lights"><i></i><i></i><i></i></span><span>Edit Screenshot</span></div>
    <div class="me-toolbar" aria-hidden="true">
      <span :class="['me-btn', { 'is-active': tool === 'select' }]" title="Select" data-target="tool-select"><svg viewBox="0 0 16 16"><path class="solid" d="M4 2.2v10.6l2.6-2.4 1.7 3.9 1.6-.7-1.7-3.8h3.6Z" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'crop' }]" title="Crop" data-target="tool-crop"><svg viewBox="0 0 16 16"><path d="M4.5 1.5v9.5a.5.5 0 0 0 .5.5h9.5M1.5 4.5H11a.5.5 0 0 1 .5.5v9.5" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'arrow' }]" title="Arrow" data-target="tool-arrow"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'rectangle' }]" title="Rectangle" data-target="tool-rectangle"><svg viewBox="0 0 16 16"><rect x="2" y="3.5" width="12" height="9" rx="1.2" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'redact' }]" title="Redact" data-target="tool-redact"><svg viewBox="0 0 16 16"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" /><path d="M2.5 2.5l11 11" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'blur' }]" title="Blur" data-target="tool-blur"><svg viewBox="0 0 16 16"><path class="solid" d="M8 1.8V14.5a4.6 4.6 0 0 1-4.6-4.6C3.4 7 8 1.8 8 1.8Z" /><path d="M8 1.8s4.6 5.2 4.6 8.1A4.6 4.6 0 0 1 8 14.5 4.6 4.6 0 0 1 3.4 9.9C3.4 7 8 1.8 8 1.8Z" /></svg></span>
      <span :class="['me-btn', { 'is-active': tool === 'pixelate' }]" title="Pixelate" data-target="tool-pixelate"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="1.5" /><path d="M6 2v12M10 2v12M2 6h12M2 10h12" /></svg></span>
      <span :class="['me-btn me-text', { 'is-active': tool === 'text' }]" title="Text" data-target="tool-text">Aa</span>
      <span class="me-divider"></span>
      <span :class="['me-btn', { 'is-disabled': !canUndo }]" title="Undo"><svg viewBox="0 0 16 16"><path d="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H8" /></svg></span>
      <span class="me-btn is-disabled" title="Redo"><svg viewBox="0 0 16 16"><path d="m10.5 3 3 3-3 3M13.5 6h-7a4 4 0 0 0 0 8H8" /></svg></span>
      <span class="me-btn is-disabled" title="Delete selection"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.2a1 1 0 0 0 1 .8h4.6a1 1 0 0 0 1-.8L12 4M6.8 6.5v5M9.2 6.5v5" /></svg></span>
      <span class="me-divider"></span>
      <span class="me-colors"><i v-for="(color, i) in palette" :key="color" :class="{ 'is-selected': i === 0 }" :style="{ background: color }"></i></span>
      <span class="me-popup">Medium<svg viewBox="0 0 10 14"><path d="m2.5 5 2.5-2.5L7.5 5M2.5 9l2.5 2.5L7.5 9" /></svg></span>
      <span class="me-hint">{{ hint }}</span>
    </div>
    <div class="me-canvas">
      <slot>
        <div class="me-image">
          <img src="../../assets/mock/capture-photo.jpg" alt="" width="1600" height="900" />
          <svg class="me-annotations" viewBox="0 0 1672 941" aria-hidden="true">
            <g :stroke="red" :stroke-width="lineWidth" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path :d="arrowPath" />
              <rect x="322" y="352" width="252" height="128" stroke-linecap="butt" />
            </g>
            <text x="915" y="300" fill="#ffffff" font-size="58" font-weight="600">Our cabin</text>
          </svg>
        </div>
      </slot>
    </div>
    <div class="me-footer" aria-hidden="true">
      <span class="me-size">{{ sizeLabel }}</span>
      <span v-if="copied" class="me-copied"><svg viewBox="0 0 16 16"><circle class="solid" cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.8-4" /></svg>Copied</span>
      <span class="me-spacer"></span>
      <span class="me-push" data-target="done">Done</span>
      <span class="me-push" data-target="copy"><svg viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>Copy</span>
      <span class="me-push is-prominent"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save…</span>
    </div>
  </div>
</template>
