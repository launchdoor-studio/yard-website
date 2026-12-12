<script setup lang="ts">
// Mirrors macos/Yard/Editor/EditorView.swift in the light appearance.
// Props let the demo reel drive it; the defaults are the hero's still frame.
import { computed } from "vue";

type Tool = "select" | "crop" | "arrow" | "line" | "rectangle" | "ellipse" | "pen" | "highlight" | "step" | "text" | "redact" | "blur" | "pixelate";
// The Background panel (BeautifyInspector.swift): `panel` is how far it has slid open (0–1),
// `frame` how far the framed preview has grown in (0–1), and `gradient` the chosen preset.
type GradientID = (typeof gradients)[number]["id"];
const props = withDefaults(defineProps<{
  tool?: Tool; canUndo?: boolean; copied?: boolean; sizeLabel?: string;
  panel?: number; frame?: number; gradient?: GradientID | null;
  /** Width over height of the capture in the slot, so the frame can fit the canvas both ways. */
  aspect?: number;
}>(), {
  tool: "select",
  canUndo: false,
  copied: false,
  sizeLabel: "2,560 × 1,440 px",
  panel: 0,
  frame: 0,
  gradient: null,
  aspect: 1672 / 941,
});

// EditorTool, in toolbar order, with its title and hint verbatim. Icons stand in for the SF Symbols.
// `folds`: in a narrow window these share a button (Shapes, Hide), so small screens leave them out.
const tools: { id: Tool; title: string; hint: string; folds?: boolean }[] = [
  { id: "select", title: "Select", hint: "Click an annotation to select it, drag to move it" },
  { id: "crop", title: "Crop", hint: "Drag over the area to keep" },
  { id: "arrow", title: "Arrow", hint: "Drag to draw an arrow" },
  { id: "line", title: "Line", hint: "Drag to draw a straight line", folds: true },
  { id: "rectangle", title: "Rectangle", hint: "Drag to draw a rectangle" },
  { id: "ellipse", title: "Ellipse", hint: "Drag to draw an ellipse", folds: true },
  { id: "pen", title: "Pen", hint: "Draw freely. The pen stays on for the next stroke" },
  { id: "highlight", title: "Highlight", hint: "Drag over text to highlight it" },
  { id: "step", title: "Numbered Steps", hint: "Click to place the next number. Delete one and the rest renumber" },
  { id: "text", title: "Text", hint: "Click where text should begin" },
  { id: "redact", title: "Redact", hint: "Drag over anything private. It's covered with solid pixels, not blurred" },
  { id: "blur", title: "Blur", hint: "Drag to blur. It obscures but doesn't erase, so use Redact for secrets", folds: true },
  { id: "pixelate", title: "Pixelate", hint: "Drag to pixelate. It obscures but doesn't erase, so use Redact for secrets", folds: true },
];
const hint = computed(() => tools.find((t) => t.id === props.tool)!.hint);

// BeautifyGradient.presets. Swift angles run clockwise from "left to right"; CSS starts at "to top".
const gradients = [
  { id: "dusk", colors: ["#6A5CFF", "#E85AA8"], angle: 45 },
  { id: "ocean", colors: ["#1FA2FF", "#12D8C2"], angle: 45 },
  { id: "sunset", colors: ["#FF7A45", "#FFC53D"], angle: 45 },
  { id: "forest", colors: ["#134E3A", "#3FB37F"], angle: 45 },
  { id: "peach", colors: ["#FFD3C4", "#FBC2EB"], angle: 45 },
  { id: "sky", colors: ["#C9E7FF", "#E9E4FF"], angle: 90 },
  { id: "aurora", colors: ["#2B1E6B", "#5B3FD6", "#27C2C2"], angle: 135 },
  { id: "graphite", colors: ["#2A2D34", "#5A606B"], angle: 90 },
] as const;
const css = (g: (typeof gradients)[number]) => `linear-gradient(${g.angle + 90}deg, ${g.colors.join(", ")})`;
const current = computed(() => gradients.find((g) => g.id === props.gradient) ?? null);
// The starter style a first background brings: 48 pt padding, 12 pt corners, a soft shadow.
// On a 605 pt wide capture, 48 pt is about 6.8% of the frame's width.
// The frame's width is the smaller of the canvas width and what its height allows, given the
// frame's own shape, so a tall frame never spills out of the canvas.
const frameStyle = computed(() => {
  const f = current.value ? props.frame * 0.068 : 0;
  const ratio = 1 / ((1 - 2 * f) / props.aspect + 2 * f);
  const width = `min(100cqw, ${100 * ratio}cqh)`;
  return {
    width,
    padding: `calc(${width} * ${f})`,
    ...(current.value ? { background: css(current.value), "--me-radius": `${props.frame * 9}px` } : {}),
  };
});
const directions = ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"];

// EditorColor.palette, in order. The first is the default selection.
const palette = ["#f22e29", "#ff8c14", "#ffd11a", "#2eb857", "#247af2", "#8c47eb", "#0d0d0f", "#ffffff"];
const red = palette[0];

// Annotations in the photo's 1672 × 941 space: Medium (8 px) on a 2560 × 1440 capture.
const lineWidth = 5.2;
const arrow = { from: { x: 880, y: 770 }, to: { x: 668, y: 585 } };
// Numbered steps (stepCircle): about 1.4 × the text size across, with a white ring.
const steps = [{ n: 1, x: 378, y: 372 }, { n: 2, x: 905, y: 790 }];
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
  <div class="mock-editor" role="img" aria-label="Yard's Edit Screenshot window with numbered steps, an arrow, a box, and a text label on a photo of a cabin by a lake">
    <div class="me-titlebar"><span class="me-lights"><i></i><i></i><i></i></span><span>Edit Screenshot</span></div>
    <div class="me-toolbar" aria-hidden="true">
      <span v-for="t in tools" :key="t.id" :class="['me-btn', { 'is-active': tool === t.id, 'me-folds': t.folds, 'me-text': t.id === 'text' }]" :title="t.title" :data-target="`tool-${t.id}`">
        <template v-if="t.id === 'text'">Aa</template>
        <svg v-else viewBox="0 0 16 16">
          <path v-if="t.id === 'select'" class="solid" d="M4 2.2v10.6l2.6-2.4 1.7 3.9 1.6-.7-1.7-3.8h3.6Z" />
          <path v-else-if="t.id === 'crop'" d="M4.5 1.5v9.5a.5.5 0 0 0 .5.5h9.5M1.5 4.5H11a.5.5 0 0 1 .5.5v9.5" />
          <path v-else-if="t.id === 'arrow'" d="M4 12 12 4M6 4h6v6" />
          <path v-else-if="t.id === 'line'" d="M3.5 12.5 12.5 3.5" />
          <rect v-else-if="t.id === 'rectangle'" x="2" y="3.5" width="12" height="9" rx="1.2" />
          <circle v-else-if="t.id === 'ellipse'" cx="8" cy="8" r="5.6" />
          <path v-else-if="t.id === 'pen'" d="M2.2 11.5c1.6-3.4 3.2-6.2 4.3-5.3 1 .8-2.2 4.9-1 5.5 1.2.7 3.3-4.1 4.7-3.6 1.2.4-.6 3.3.6 3.5.9.2 2-1.2 2.6-2" />
          <path v-else-if="t.id === 'highlight'" d="m9.6 2.4 4 4-5.5 5.5-4-4ZM4.1 7.9 2.6 12.4l1 1 4.5-1.5M2 14.5h6" />
          <g v-else-if="t.id === 'step'"><circle cx="8" cy="8" r="6" /><path d="M6.9 6.1 8.4 5v6" /></g>
          <g v-else-if="t.id === 'redact'"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" /><path d="M2.5 2.5l11 11" /></g>
          <g v-else-if="t.id === 'blur'"><path class="solid" d="M8 1.8V14.5a4.6 4.6 0 0 1-4.6-4.6C3.4 7 8 1.8 8 1.8Z" /><path d="M8 1.8s4.6 5.2 4.6 8.1A4.6 4.6 0 0 1 8 14.5 4.6 4.6 0 0 1 3.4 9.9C3.4 7 8 1.8 8 1.8Z" /></g>
          <path v-else-if="t.id === 'pixelate'" d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12.5ZM6 2v12M10 2v12M2 6h12M2 10h12" />
        </svg>
      </span>
      <span class="me-divider"></span>
      <span :class="['me-btn', { 'is-active': panel > 0.5 }]" title="Background (⌘B)" data-target="tool-background"><svg viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="13" height="11" rx="1.6" /><path d="m1.8 11.2 3.6-3.6 3 3 2-2 3.8 3.6" /><circle cx="10.6" cy="5.9" r="1.1" /></svg></span>
      <span class="me-divider"></span>
      <span :class="['me-btn', { 'is-disabled': !canUndo }]" title="Undo"><svg viewBox="0 0 16 16"><path d="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H8" /></svg></span>
      <span class="me-btn is-disabled" title="Redo"><svg viewBox="0 0 16 16"><path d="m10.5 3 3 3-3 3M13.5 6h-7a4 4 0 0 0 0 8H8" /></svg></span>
      <span class="me-btn is-disabled" title="Delete selection"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.2a1 1 0 0 0 1 .8h4.6a1 1 0 0 0 1-.8L12 4M6.8 6.5v5M9.2 6.5v5" /></svg></span>
      <span class="me-divider"></span>
      <span class="me-btn me-color" title="Color"><i :style="{ background: palette[0] }"></i></span>
      <span class="me-weight" title="Stroke Width"><svg viewBox="0 0 16 16"><path d="M2 4h12" stroke-width="1" /><path d="M2 8h12" stroke-width="1.8" /><path d="M2 12.2h12" stroke-width="2.8" /></svg></span>
      <span class="me-hint">{{ hint }}</span>
    </div>
    <div class="me-body">
    <div class="me-canvas">
      <div class="me-frame" :style="frameStyle">
      <slot>
        <div class="me-image">
          <img src="../../assets/mock/capture-photo.jpg" alt="" width="1600" height="900" />
          <svg class="me-annotations" viewBox="0 0 1672 941" aria-hidden="true">
            <g :stroke="red" :stroke-width="lineWidth" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path :d="arrowPath" />
              <rect x="378" y="372" width="282" height="210" stroke-linecap="butt" />
            </g>
            <text x="955" y="830" fill="#ffffff" font-size="58" font-weight="600">Our cabin</text>
            <g v-for="step in steps" :key="step.n">
              <circle :cx="step.x" :cy="step.y" r="31" :fill="red" stroke="#ffffff" stroke-width="4" />
              <text :x="step.x" :y="step.y + 12" fill="#ffffff" font-size="35" font-weight="700" text-anchor="middle">{{ step.n }}</text>
            </g>
          </svg>
        </div>
      </slot>
      </div>
    </div>
    <div class="me-panel" :style="{ width: `${panel * 210}px` }" aria-hidden="true">
      <div class="me-panel-inner">
        <b class="me-ptitle">Background</b>
        <div class="me-seg">
          <span :class="{ on: !current }">None</span><span>Plain</span><span :class="{ on: current }" data-target="seg-gradient">Gradient</span><span>Image</span>
        </div>
        <template v-if="current">
          <div class="me-swatches">
            <i v-for="g in gradients" :key="g.id" :class="{ on: g.id === gradient }" :style="{ background: css(g) }" :data-target="`swatch-${g.id}`"></i>
          </div>
          <div class="me-dirs"><span v-for="(d, i) in directions" :key="d" :class="{ on: i === 1 }">{{ d }}</span></div>
        </template>
        <p v-else class="me-note">Transparent. PNG keeps it; JPEG fills it with white.</p>
        <div class="me-prow"><b class="me-ptitle">Padding</b><span>{{ current ? 48 : 0 }} pt</span></div>
        <div class="me-slider"><i :style="{ width: current ? '30%' : '0%' }"></i></div>
        <div class="me-prow"><b class="me-ptitle">Corners</b><span>{{ current ? 12 : 0 }} pt</span></div>
        <div class="me-slider"><i :style="{ width: current ? '37.5%' : '0%' }"></i></div>
        <b class="me-ptitle">Shadow</b>
        <div class="me-seg"><span :class="{ on: !current }">Off</span><span :class="{ on: current }">Soft</span><span>Strong</span></div>
        <b class="me-ptitle">Size</b>
        <span class="me-popup me-size-menu">Auto (fit the capture)<svg viewBox="0 0 10 14"><path d="m2.5 5 2.5-2.5L7.5 5M2.5 9l2.5 2.5L7.5 9" /></svg></span>
        <span class="me-push me-reset">Reset</span>
      </div>
    </div>
    </div>
    <div class="me-footer" aria-hidden="true">
      <span class="me-size">{{ sizeLabel }}</span>
      <span v-if="copied" class="me-copied"><svg viewBox="0 0 16 16"><circle class="solid" cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.8-4" /></svg>Copied</span>
      <span class="me-spacer"></span>
      <span class="me-push" data-target="done">Done</span>
      <span class="me-push me-copy-text"><svg viewBox="0 0 16 16"><path d="M5 2H3.5A1.5 1.5 0 0 0 2 3.5V5M11 2h1.5A1.5 1.5 0 0 1 14 3.5V5M5 14H3.5A1.5 1.5 0 0 1 2 12.5V11M11 14h1.5a1.5 1.5 0 0 0 1.5-1.5V11M5.5 6h5M8 6v4.5" /></svg>Copy Text</span>
      <span class="me-push" data-target="copy"><svg viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>Copy</span>
      <span class="me-push is-prominent"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save…</span>
    </div>
  </div>
</template>
