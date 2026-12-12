<script setup lang="ts">
// The redaction story, looping: in the editor, an API key is redacted, an email pixelated and a
// phone number blurred, then the result is copied. Mirrors macos/Yard/Editor (tool order, icons,
// the black redaction colour, the dashed selection after drawing). Every frame is a pure function
// of `t`; the component drives `t` itself while it's on screen.
// Geometry is in em: the stage is 80 × 60em (font-size 1.25cqw).
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const LOOP = 13;
// Server render and reduced motion show the finished frame.
const t = ref(10);

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const span = (a: number, b: number) => ease(clamp01((t.value - a) / (b - a)));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

type P = { x: number; y: number };
type Region = { x: number; y: number; w: number; h: number };
// Value cells in the captured settings page, in stage em.
const key: Region = { x: 29.6, y: 38.6, w: 24.4, h: 3.2 };
const email: Region = { x: 29.6, y: 27.4, w: 15, h: 3.2 };
const phone: Region = { x: 29.6, y: 33, w: 14.6, h: 3.2 };

// Toolbar buttons: 2.9em wide with .5em gaps from x 5.2, in EditorTool order (Redact is 10,
// Blur 11, Pixelate 12); footer buttons are right-aligned.
const tool = (i: number): P => ({ x: 6.65 + i * 3.4, y: 8.5 });
const REDACT = 10, BLUR = 11, PIXELATE = 12;
const copyButton: P = { x: 63.8, y: 54.5 };
const home: P = { x: 44, y: 47 };
const start = (r: Region): P => ({ x: r.x, y: r.y });
const end = (r: Region): P => ({ x: r.x + r.w, y: r.y + r.h });

// Pointer path: [start, end, from, to]; it rests where it stopped.
const moves: [number, number, P, P][] = [
  [0.6, 1.2, home, tool(REDACT)],
  [1.4, 1.8, tool(REDACT), start(key)],
  [1.9, 2.9, start(key), end(key)],
  [3.3, 3.9, end(key), tool(PIXELATE)],
  [4.1, 4.5, tool(PIXELATE), start(email)],
  [4.6, 5.5, start(email), end(email)],
  [5.9, 6.4, end(email), tool(BLUR)],
  [6.6, 7.0, tool(BLUR), start(phone)],
  [7.1, 7.9, start(phone), end(phone)],
  [8.3, 9.0, end(phone), copyButton],
  [11.4, 12.2, copyButton, home],
];
const pointer = computed(() => {
  let p = home;
  for (const [a, b, from, to] of moves) {
    if (t.value < a) break;
    const k = span(a, b);
    p = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
  }
  return { left: `${p.x}em`, top: `${p.y}em`, opacity: 1 - span(12.3, 12.7) };
});
const clicks = [1.3, 4.0, 6.5, 9.1];
const drags: [number, number][] = [[1.9, 2.9], [4.6, 5.5], [7.1, 7.9]];
const pressed = computed(() => clicks.some((c) => t.value >= c && t.value < c + 0.15) || drags.some(([a, b]) => t.value >= a && t.value < b));

const activeTool = computed(() => {
  if (t.value >= 6.5 && t.value < 7.9) return "blur";
  if (t.value >= 4.0 && t.value < 5.5) return "pixelate";
  if (t.value >= 1.3 && t.value < 2.9) return "redact";
  return "select";
});

// Each effect grows with its drag, then everything fades out together before the loop restarts.
const fade = computed(() => 1 - span(12.2, 12.7));
const grow = (r: Region, a: number, b: number) => {
  const k = t.value < a ? 0 : span(a, b);
  return { left: `${r.x}em`, top: `${r.y}em`, width: `${r.w * k}em`, height: `${r.h * k}em`, opacity: fade.value, visibility: (k > 0 ? "visible" : "hidden") as "visible" | "hidden" };
};
const redaction = computed(() => grow(key, 1.9, 2.9));
const pixelation = computed(() => grow(email, 4.6, 5.5));
const blur = computed(() => grow(phone, 7.1, 7.9));
// After a drag, Yard selects what was drawn: a dashed outline until the next tool is picked.
const selection = computed(() => {
  const r = t.value >= 7.9 && t.value < 9.1 ? phone : t.value >= 5.5 && t.value < 6.5 ? email : t.value >= 2.9 && t.value < 4.0 ? key : null;
  return r ? { left: `${r.x - 0.5}em`, top: `${r.y - 0.5}em`, width: `${r.w + 1}em`, height: `${r.h + 1}em` } : null;
});
const canUndo = computed(() => t.value >= 2.9 && t.value < 12.2);
const copied = computed(() => t.value >= 9.2 && t.value < 11.2);

const captions = [
  { from: 0, to: 3.2, text: "Redact covers it with solid pixels." },
  { from: 3.2, to: 8.2, text: "Pixelate or blur what only needs softening." },
  { from: 8.2, to: 13, text: "Redaction erases. Blur and pixelate only obscure." },
];
const caption = computed(() => captions.find((c) => t.value >= c.from && t.value < c.to)?.text ?? captions[0].text);

// The pixelated email is real pixelation: the text drawn at full size, averaged down to blocks,
// and shown with nearest-neighbour scaling.
const pixels = ref<HTMLCanvasElement>();
const drawPixels = () => {
  const out = pixels.value;
  if (!out) return;
  const full = document.createElement("canvas");
  full.width = 300; full.height = 64; // 15 × 3.2em at 20px per em
  const ctx = full.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, full.width, full.height);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = '600 30px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText("maya@example.com", 8, 33);
  out.width = 30; out.height = 6;
  const small = out.getContext("2d")!;
  small.imageSmoothingQuality = "high";
  small.drawImage(full, 0, 0, out.width, out.height);
};

// Play only while on screen; hold the finished frame for reduced motion.
const root = ref<HTMLElement>();
let frame = 0, last = 0, observer: IntersectionObserver | undefined;
const tick = (now: number) => {
  if (last) t.value = (t.value + Math.min(0.05, (now - last) / 1000)) % LOOP;
  last = now;
  frame = requestAnimationFrame(tick);
};
onMounted(() => {
  drawPixels();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // ?redact=4.7 freezes the loop at that second, for checking frames.
  const frozen = Number(new URLSearchParams(location.search).get("redact"));
  if (frozen) { t.value = frozen; return; }
  t.value = 0;
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    if (!entry.isIntersecting && frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { threshold: 0.25 });
  observer.observe(root.value!);
});
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame); });
</script>

<template>
  <figure ref="root" class="redact-reel">
    <div class="rr-stage" role="img" aria-label="In Yard's editor, an API key on a settings page is covered with a solid black redaction, an email address is pixelated, a phone number is blurred, and the result is copied.">
      <div class="rr-window" aria-hidden="true">
        <div class="rr-titlebar"><span class="me-lights"><i></i><i></i><i></i></span>Edit Screenshot</div>
        <div class="rr-toolbar">
          <span :class="['rr-btn', { 'is-active': activeTool === 'select' }]"><svg viewBox="0 0 16 16"><path class="solid" d="M4 2.2v10.6l2.6-2.4 1.7 3.9 1.6-.7-1.7-3.8h3.6Z" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M4.5 1.5v9.5a.5.5 0 0 0 .5.5h9.5M1.5 4.5H11a.5.5 0 0 1 .5.5v9.5" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M3.5 12.5 12.5 3.5" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><rect x="2" y="3.5" width="12" height="9" rx="1.2" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.6" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M2.2 11.5c1.6-3.4 3.2-6.2 4.3-5.3 1 .8-2.2 4.9-1 5.5 1.2.7 3.3-4.1 4.7-3.6 1.2.4-.6 3.3.6 3.5.9.2 2-1.2 2.6-2" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="m9.6 2.4 4 4-5.5 5.5-4-4ZM4.1 7.9 2.6 12.4l1 1 4.5-1.5M2 14.5h6" /></svg></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /><path d="M6.9 6.1 8.4 5v6" /></svg></span>
          <span class="rr-btn rr-text">Aa</span>
          <span :class="['rr-btn', { 'is-active': activeTool === 'redact' }]"><svg viewBox="0 0 16 16"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" /><path d="M2.5 2.5l11 11" /></svg></span>
          <span :class="['rr-btn', { 'is-active': activeTool === 'blur' }]"><svg viewBox="0 0 16 16"><path class="solid" d="M8 1.8V14.5a4.6 4.6 0 0 1-4.6-4.6C3.4 7 8 1.8 8 1.8Z" /><path d="M8 1.8s4.6 5.2 4.6 8.1A4.6 4.6 0 0 1 8 14.5 4.6 4.6 0 0 1 3.4 9.9C3.4 7 8 1.8 8 1.8Z" /></svg></span>
          <span :class="['rr-btn', { 'is-active': activeTool === 'pixelate' }]"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="1.5" /><path d="M6 2v12M10 2v12M2 6h12M2 10h12" /></svg></span>
          <span class="rr-divider"></span>
          <span class="rr-btn"><svg viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="13" height="11" rx="1.6" /><path d="m1.8 11.2 3.6-3.6 3 3 2-2 3.8 3.6" /><circle cx="10.6" cy="5.9" r="1.1" /></svg></span>
          <span class="rr-divider"></span>
          <span :class="['rr-btn', { 'is-disabled': !canUndo }]"><svg viewBox="0 0 16 16"><path d="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H8" /></svg></span>
          <span class="rr-btn is-disabled"><svg viewBox="0 0 16 16"><path d="m10.5 3 3 3-3 3M13.5 6h-7a4 4 0 0 0 0 8H8" /></svg></span>
          <span :class="['rr-btn', { 'is-disabled': !selection }]"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.2a1 1 0 0 0 1 .8h4.6a1 1 0 0 0 1-.8L12 4M6.8 6.5v5M9.2 6.5v5" /></svg></span>
          <span class="rr-divider"></span>
          <span class="rr-btn rr-color"><i></i></span>
        </div>
        <div class="rr-canvas"></div>
        <div class="rr-footer">
          <span class="rr-size">2,480 × 1,440 px</span>
          <span v-if="copied" class="rr-copied"><svg viewBox="0 0 16 16"><circle class="solid" cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.8-4" /></svg>Copied</span>
          <span class="rr-push rr-done">Done</span>
          <span class="rr-push rr-copy-text"><svg viewBox="0 0 16 16"><path d="M5 2H3.5A1.5 1.5 0 0 0 2 3.5V5M11 2h1.5A1.5 1.5 0 0 1 14 3.5V5M5 14H3.5A1.5 1.5 0 0 1 2 12.5V11M11 14h1.5a1.5 1.5 0 0 0 1.5-1.5V11M5.5 6h5M8 6v4.5" /></svg>Copy Text</span>
          <span class="rr-push rr-copy" :class="{ 'is-pressed': t >= 9.1 && t < 9.25 }"><svg viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>Copy</span>
          <span class="rr-push rr-save"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save…</span>
        </div>
      </div>

      <!-- The captured page: a made-up account settings screen. -->
      <div class="rr-capture" aria-hidden="true">
        <div class="rr-page-head"><span class="rr-avatar">MO</span><div><b>Account</b><span>Workspace settings</span></div></div>
        <div class="rr-row" style="top: 9em"><span>Name</span><b>Maya Okafor</b></div>
        <div class="rr-row" style="top: 14.4em"><span>Email</span><b>maya@example.com</b></div>
        <div class="rr-row" style="top: 20em"><span>Phone</span><b>+1 (555) 013-2847</b></div>
        <div class="rr-row" style="top: 25.6em"><span>API key</span><b class="rr-mono">sk_live_51Nf7Qz2XkP9vRt3Lm8</b></div>
      </div>

      <div class="rr-effect rr-pixelate" :style="pixelation" aria-hidden="true"><canvas ref="pixels" :style="{ width: `${email.w}em`, height: `${email.h}em` }"></canvas></div>
      <div class="rr-effect rr-blur" :style="blur" aria-hidden="true"><span :style="{ width: `${phone.w}em`, height: `${phone.h}em` }"><b>+1 (555) 013-2847</b></span></div>
      <div class="rr-effect rr-redaction" :style="redaction" aria-hidden="true"></div>
      <div v-if="selection" class="rr-selection" :style="selection" aria-hidden="true"></div>

      <svg class="sr-pointer rr-pointer" :class="{ 'is-pressed': pressed }" :style="pointer" viewBox="0 0 16 22" aria-hidden="true"><path d="M1.5 1.5v16.2l4.2-4 2.7 6.3 2.6-1.1-2.7-6.2h5.9Z" /></svg>
    </div>
    <figcaption class="sr-caption" aria-live="off">{{ caption }}</figcaption>
  </figure>
</template>
