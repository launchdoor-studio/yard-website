<script setup lang="ts">
// The looping product demo: ⇧⌘4, drag an area, open the preview in the editor,
// draw a box and an arrow, add a gradient background, copy, done. Every frame is a pure function of `t`
// (seconds), so scripts/record-demo.mjs can render it frame by frame.
// Labels, hints, and colours come from the SwiftUI sources the mocks mirror.
import { computed, nextTick, onMounted, reactive, ref } from "vue";
import EditorMock from "./EditorMock.vue";
import MacDesktop from "./MacDesktop.vue";
import PreviewMock from "./PreviewMock.vue";

// The loop is 15 s long (DEMO_SECONDS in demo-main.ts and record-demo.mjs); frame 15.0 matches frame 0.
const props = defineProps<{ t: number }>();

// Desktop geometry in cqw (the reel is 100 × 62.5). The screen is 1512 pt wide at 2×.
const pxPerCqw = (1512 / 100) * 2;
const home = { x: 86, y: 50 };
const selStart = { x: 33, y: 15.5 };
const selEnd = { x: 73, y: 38 };

// Annotations in captured-pixel space (1210 × 680), drawn in EditorColor red at Medium.
const capture = { w: Math.round((selEnd.x - selStart.x) * pxPerCqw), h: Math.round((selEnd.y - selStart.y) * pxPerCqw) };
const rectFrom = { x: 660, y: 318 }, rectTo = { x: 990, y: 640 };
const arrowFrom = { x: 330, y: 150 }, arrowTo = { x: 640, y: 360 };
const red = "#f22e29";

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const span = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const root = ref<HTMLElement>();
// Centres of buttons and the canvas rect, in cqw, measured once after mount.
const targets = reactive<Record<string, { x: number; y: number }>>({});
const canvas = reactive({ x: 0, y: 0, w: 1, h: 1 });

// While true, the Background panel is drawn open so its swatches can be measured.
const measuringPanel = ref(false);

onMounted(async () => {
  // Measure with the entrance transforms off so targets match the settled layout.
  root.value!.classList.add("is-measuring");
  const box = root.value!.getBoundingClientRect();
  const toCqw = (v: number) => (v / box.width) * 100;
  const measureTargets = () => root.value!.querySelectorAll<HTMLElement>("[data-target]").forEach((el) => {
    const r = el.getBoundingClientRect();
    targets[el.dataset.target!] = { x: toCqw(r.left + r.width / 2 - box.left), y: toCqw(r.top + r.height / 2 - box.top) };
  });
  // The annotations are drawn before the panel opens, so the canvas is measured with it closed.
  measureTargets();
  const image = root.value!.querySelector<HTMLElement>(".reel-editor .me-image")!.getBoundingClientRect();
  Object.assign(canvas, { x: toCqw(image.left - box.left), y: toCqw(image.top - box.top), w: toCqw(image.width), h: toCqw(image.height) });
  measuringPanel.value = true;
  await nextTick();
  measureTargets();
  measuringPanel.value = false;
  await nextTick();
  root.value!.classList.remove("is-measuring");
});

const onCanvas = (p: { x: number; y: number }) => ({ x: canvas.x + (p.x / capture.w) * canvas.w, y: canvas.y + (p.y / capture.h) * canvas.h });
const at = (name: string) => targets[name] ?? home;

// Cursor path: [start time, end time, from, to]. Between moves it rests where it stopped.
const moves = computed(() => [
  [0.9, 1.5, home, selStart],
  [1.6, 2.8, selStart, selEnd],
  [3.1, 3.9, selEnd, at("edit")],
  [4.6, 5.2, at("edit"), at("tool-rectangle")],
  [5.4, 5.75, at("tool-rectangle"), onCanvas(rectFrom)],
  [5.8, 6.6, onCanvas(rectFrom), onCanvas(rectTo)],
  [6.8, 7.3, onCanvas(rectTo), at("tool-arrow")],
  [7.45, 7.8, at("tool-arrow"), onCanvas(arrowFrom)],
  [7.9, 8.6, onCanvas(arrowFrom), onCanvas(arrowTo)],
  [8.8, 9.3, onCanvas(arrowTo), at("tool-background")],
  [9.8, 10.3, at("tool-background"), at("seg-gradient")],
  [10.9, 11.3, at("seg-gradient"), at("swatch-sunset")],
  [11.5, 12.0, at("swatch-sunset"), at("copy")],
  [13.2, 13.7, at("copy"), at("done")],
  [14.0, 14.6, at("done"), home],
] as const);

const cursor = computed(() => {
  let pos = home;
  for (const [a, b, from, to] of moves.value) {
    if (props.t < a) break;
    const k = span(props.t, a, b);
    pos = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
  }
  return pos;
});

const clicks = [4.0, 5.25, 7.35, 9.35, 10.35, 11.35, 12.05, 13.8];
const pressed = computed(() => clicks.some((c) => props.t >= c && props.t < c + 0.15) || (props.t >= 1.6 && props.t < 2.8) || (props.t >= 5.8 && props.t < 6.6) || (props.t >= 7.9 && props.t < 8.6));

const time = computed(() => props.t);
const keysVisible = computed(() => time.value >= 0.45 && time.value < 1.5);
const overlayOn = computed(() => time.value >= 0.9 && time.value < 2.9);
const dragging = computed(() => time.value >= 1.6);
const selection = computed(() => {
  const k = span(time.value, 1.6, 2.8);
  return { x: selStart.x, y: selStart.y, w: (selEnd.x - selStart.x) * k, h: (selEnd.y - selStart.y) * k };
});
const sizeLabel = computed(() => `${Math.round(selection.value.w * pxPerCqw)} × ${Math.round(selection.value.h * pxPerCqw)}`);

// The preview card grows out of the corner, shows its actions once the pointer is over it,
// and closes the moment the editor opens; its countdown stops while hovered.
const previewIn = computed(() => span(time.value, 3.0, 3.3) * (time.value < 4.2 ? 1 : 0));
const previewHovered = computed(() => time.value >= 3.7);
const previewProgress = computed(() => 1 - (Math.min(time.value, 3.7) - 3.0) / 10);
const editorIn = computed(() => (time.value < 13.85 ? span(time.value, 4.2, 4.45) : 1 - span(time.value, 13.85, 14.05)));
const tool = computed(() => (time.value >= 7.35 ? "arrow" : time.value >= 5.25 ? "rectangle" : "select"));
const rectK = computed(() => span(time.value, 5.8, 6.6));
const arrowK = computed(() => span(time.value, 7.9, 8.6));
const copied = computed(() => time.value >= 12.1 && time.value < 13.6);
// ⌘B opens the Background panel; Gradient brings the first preset with the starter padding,
// corners and shadow; then a second preset is picked.
const panel = computed(() => (measuringPanel.value ? 1 : span(time.value, 9.35, 9.65)));
const frame = computed(() => span(time.value, 10.35, 10.75));
const gradient = computed(() => (measuringPanel.value ? "dusk" : time.value >= 11.35 ? "sunset" : time.value >= 10.35 ? "dusk" : null));

const rectPath = computed(() => {
  const k = rectK.value;
  if (time.value < 5.8) return "";
  const x2 = mix(rectFrom.x, rectTo.x, k), y2 = mix(rectFrom.y, rectTo.y, k);
  return `M${rectFrom.x} ${rectFrom.y}H${x2}V${y2}H${rectFrom.x}Z`;
});
const arrowPath = computed(() => {
  if (time.value < 7.9) return "";
  const k = arrowK.value;
  const end = { x: mix(arrowFrom.x, arrowTo.x, k), y: mix(arrowFrom.y, arrowTo.y, k) };
  if (Math.hypot(end.x - arrowFrom.x, end.y - arrowFrom.y) < 3) return "";
  const angle = Math.atan2(end.y - arrowFrom.y, end.x - arrowFrom.x);
  const head = 26, spread = Math.PI / 7;
  return `M${arrowFrom.x} ${arrowFrom.y}L${end.x} ${end.y}M${end.x} ${end.y}L${end.x - head * Math.cos(angle - spread)} ${end.y - head * Math.sin(angle - spread)}M${end.x} ${end.y}L${end.x - head * Math.cos(angle + spread)} ${end.y - head * Math.sin(angle + spread)}`;
});

// The captured image is the desktop itself, cropped to the selection (Yard's own overlay is never in it).
const cropStyle = {
  width: `${(100 / (selEnd.x - selStart.x)) * 100}%`,
  left: `${(-selStart.x / (selEnd.x - selStart.x)) * 100}%`,
  top: `${(-selStart.y / (selEnd.y - selStart.y)) * 100}%`,
};
const crosshair = computed(() => overlayOn.value);
</script>

<template>
  <div ref="root" class="demo-reel" aria-hidden="true">
    <MacDesktop />

    <div v-if="overlayOn" class="reel-overlay">
      <div v-if="!dragging" class="reel-dim"></div>
      <span v-if="!dragging" class="cd-label reel-hint">Drag to capture · Space for window · Esc to cancel</span>
      <div v-else class="cd-highlight reel-selection" :style="{ left: `${selection.x}cqw`, top: `${selection.y}cqw`, width: `${selection.w}cqw`, height: `${selection.h}cqw` }">
        <span v-if="selection.w > 2" class="cd-label">{{ sizeLabel }}</span>
      </div>
    </div>

    <div class="reel-preview" :style="{ opacity: previewIn, transform: `translateY(${(1 - previewIn) * 0.66}cqw) scale(${0.9 + previewIn * 0.1})`, visibility: previewIn > 0 ? 'visible' : 'hidden' }">
      <PreviewMock :hovered="previewHovered" :progress="previewProgress" :size-label="`${capture.w} × ${capture.h}`">
        <div class="reel-crop" :style="{ aspectRatio: `${capture.w} / ${capture.h}` }"><div class="reel-crop-inner" :style="cropStyle"><MacDesktop /></div></div>
      </PreviewMock>
    </div>

    <div class="reel-editor" :style="{ opacity: editorIn, transform: `scale(${0.97 + editorIn * 0.03})`, visibility: editorIn > 0 ? 'visible' : 'hidden' }">
      <EditorMock :tool="tool" :can-undo="t >= 6.6" :copied="copied" :panel="panel" :frame="frame" :gradient="gradient" :aspect="capture.w / capture.h" :size-label="`${capture.w.toLocaleString('en-US')} × ${capture.h.toLocaleString('en-US')} px`">
        <div class="me-image reel-crop">
          <div class="reel-crop-inner" :style="cropStyle"><MacDesktop /></div>
          <svg class="me-annotations" :viewBox="`0 0 ${capture.w} ${capture.h}`">
            <g :stroke="red" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path :d="rectPath" stroke-linecap="butt" stroke-linejoin="miter" />
              <path :d="arrowPath" />
            </g>
          </svg>
        </div>
      </EditorMock>
    </div>

    <div class="reel-keys" :style="{ opacity: keysVisible ? 1 : 0 }"><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd></div>

    <svg v-if="crosshair" class="reel-cursor reel-crosshair" :style="{ left: `${cursor.x}cqw`, top: `${cursor.y}cqw` }" viewBox="0 0 20 20"><path d="M10 1v18M1 10h18" /></svg>
    <svg v-else class="reel-cursor reel-arrow" :class="{ pressed }" :style="{ left: `${cursor.x}cqw`, top: `${cursor.y}cqw` }" viewBox="0 0 28 34"><path d="M3 2.5v24l6.3-6.1 4 9.6 4-1.8-4-9.4h8.8L3 2.5Z" /></svg>
  </div>
</template>
