<script setup lang="ts">
// The stack story, looping: captures arrive and stack in the corner, one is copied, one is
// swiped away, the rest time out, then ⌥⇧⌘H opens Recent Captures and one comes back.
// Mirrors PreviewCard and RecentCapturesController in macos/Yard/Preview. Every frame is a pure
// function of `t`; the component drives `t` itself while it's on screen.
// Geometry is in em: the stage is 80 × 64em (font-size 1.25cqw).
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import PreviewMock from "./PreviewMock.vue";
import photoA from "../../assets/mock/photo-5.jpg";
import photoB from "../../assets/mock/photo-3.jpg";
import photoC from "../../assets/mock/capture-photo.jpg";

const LOOP = 12.5;
const t = ref(8.3);

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const span = (a: number, b: number) => ease(clamp01((t.value - a) / (b - a)));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
// A soft spring for cards arriving: overshoots a little, then settles.
const spring = (a: number, d = 0.55) => {
  const x = clamp01((t.value - a) / d);
  return x === 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(7 * x);
};

const STEP = 16; // card height 15em + 1em gap
const INSET = 1.6;

type Card = { id: string; src: string; size: string; arrive: number; leave: number; swipe?: boolean; back?: number };
const cards: Card[] = [
  { id: "a", src: photoA, size: "960 × 640", arrive: 0.5, leave: 5.6 },
  { id: "b", src: photoB, size: "1440 × 960", arrive: 1.2, leave: 5.6, back: 9.15 },
  { id: "c", src: photoC, size: "2880 × 1620", arrive: 1.9, leave: 4.5, swipe: true },
];

/** How much a card occupies its slot, 0–1 (drives the stack closing up around it). */
const weight = (c: Card) => {
  const first = clamp01((t.value - c.arrive) / 0.35) * (1 - span(c.leave + 0.15, c.leave + 0.6));
  return c.back ? Math.max(first, clamp01((t.value - c.back) / 0.35) * (1 - span(11.6, 12.1))) : first;
};

const cardStyles = computed(() =>
  cards.map((c, i) => {
    const slot = cards.slice(i + 1).reduce((sum, later) => sum + weight(later), 0);
    const returning = c.back !== undefined && t.value >= c.back;
    const inK = returning ? spring(c.back!) : spring(c.arrive);
    let opacity = clamp01((t.value - (returning ? c.back! : c.arrive)) / 0.2);
    let x = 0, scale = mix(0.88, 1, inK);
    if (returning) {
      opacity *= 1 - span(11.6, 12.1);
      scale *= mix(1, 0.92, span(11.6, 12.1));
    } else if (c.swipe) {
      const s = span(c.leave, c.leave + 0.35);
      x = s * 30; opacity *= 1 - s;
    } else {
      const s = span(c.leave, c.leave + 0.4);
      opacity *= 1 - s; scale *= mix(1, 0.9, s);
    }
    return {
      id: c.id,
      src: c.src,
      size: c.size,
      hidden: opacity <= 0.001,
      style: { bottom: `${INSET + slot * STEP}em`, right: `${INSET}em`, opacity, transform: `translateX(${x}em) scale(${scale})` },
      hovered: c.id === "c" && t.value > 2.7 && t.value < 4.5,
      copied: c.id === "c" && t.value > 3.35 && t.value < 4.5,
      progress: returning ? 1 - clamp01((t.value - c.back!) / 6) : 1 - clamp01((t.value - c.arrive) / 9),
    };
  }),
);

// ⌥⇧⌘H keycaps, then the Recent Captures panel.
const keys = computed(() => ({ opacity: span(6.2, 6.45) * (1 - span(7.05, 7.3)), pressed: t.value > 6.6 && t.value < 6.95 }));
const panel = computed(() => {
  const k = span(6.85, 7.2) * (1 - span(8.85, 9.1));
  return { opacity: k, transform: `scale(${mix(0.96, 1, k)})`, hidden: k <= 0.001 };
});
const selected = computed(() => (t.value < 7.85 ? 0 : 1));
const restorePressed = computed(() => t.value > 8.55 && t.value < 8.8);
const thumbs = [
  { src: photoC, when: "Just now", size: "2880 × 1620" },
  { src: photoB, when: "1 min ago", size: "1440 × 960" },
  { src: photoA, when: "1 min ago", size: "960 × 640" },
];

// The pointer: [start, end, from, to] in em; it rests where it stopped.
type P = { x: number; y: number };
const home: P = { x: 46, y: 46 };
const onC: P = { x: 66.5, y: 52.8 };
const swiped: P = { x: 78, y: 52.8 };
const thumbA: P = { x: 21, y: 28 };
const thumbB: P = { x: 40.5, y: 28 };
const restore: P = { x: 40.5, y: 35.6 };
const moves: [number, number, P, P][] = [
  [2.2, 2.75, home, onC],
  [4.45, 4.8, onC, swiped],
  [4.9, 5.6, swiped, home],
  [7.25, 7.75, home, thumbA],
  [7.75, 8.1, thumbA, thumbB],
  [8.15, 8.5, thumbB, restore],
  [9.3, 10, restore, home],
];
const pointer = computed(() => {
  let p = home;
  for (const [a, b, from, to] of moves) {
    if (t.value < a) break;
    const k = span(a, b);
    p = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
  }
  const visible = clamp01((t.value - 1.9) / 0.3) * (1 - span(11.4, 11.8));
  return { left: `${p.x}em`, top: `${p.y}em`, opacity: visible };
});

const captions = [
  { from: 0, to: 4.4, text: "Take a few. They stack up." },
  { from: 4.4, to: 6.15, text: "Swipe one away, or let them go." },
  { from: 6.15, to: 12.5, text: "⌥⇧⌘H brings any of them back." },
];
const caption = computed(() => captions.find((c) => t.value >= c.from && t.value < c.to)?.text ?? captions[0].text);

// Play only while on screen; hold one frame for reduced motion.
const root = ref<HTMLElement>();
let frame = 0, last = 0, visible = false, observer: IntersectionObserver | undefined;
const tick = (now: number) => {
  if (last) t.value = (t.value + Math.min(0.05, (now - last) / 1000)) % LOOP;
  last = now;
  frame = requestAnimationFrame(tick);
};
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // ?reel=4.7 freezes the loop at that second, for checking frames.
  const frozen = Number(new URLSearchParams(location.search).get("reel"));
  if (frozen) { t.value = frozen; return; }
  t.value = 0;
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { threshold: 0.25 });
  observer.observe(root.value!);
});
onBeforeUnmount(() => { observer?.disconnect(); cancelAnimationFrame(frame); });
</script>

<template>
  <figure ref="root" class="stack-reel">
    <div class="sr-stage" role="img" aria-label="Three captures stack in the corner of a Mac screen. One is copied and one swiped away. Pressing Option Shift Command H opens Recent Captures, and a capture is restored to the corner.">
      <div v-for="card in cardStyles" v-show="!card.hidden" :key="card.id" class="sr-card" :style="card.style">
        <PreviewMock :hovered="card.hovered" :copied="card.copied" :size-label="card.size" :progress="card.progress"><img :src="card.src" alt="" /></PreviewMock>
      </div>

      <div class="sr-keys" :class="{ 'is-pressed': keys.pressed }" :style="{ opacity: keys.opacity }" aria-hidden="true">
        <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>H</kbd>
      </div>

      <div v-show="!panel.hidden" class="sr-panel" :style="{ opacity: panel.opacity, transform: panel.transform }" aria-hidden="true">
        <div class="sr-panel-head"><strong>Recent Captures</strong><span>Last 24 hours</span><em>Clear All</em></div>
        <div class="sr-thumbs">
          <div v-for="(thumb, i) in thumbs" :key="thumb.src" class="sr-thumb" :class="{ 'is-selected': i === selected }">
            <div class="sr-thumb-image"><img :src="thumb.src" alt="" /></div>
            <div class="sr-thumb-label">
              <span v-if="i !== selected"><b>{{ thumb.when }}</b>{{ thumb.size }}</span>
              <span v-else class="sr-restore" :class="{ 'is-pressed': restorePressed }">
                <svg viewBox="0 0 16 16"><path d="M6 4 3 7l3 3M3.5 7H10a3.5 3.5 0 0 1 0 7H8" /></svg>Restore
              </span>
            </div>
          </div>
        </div>
        <div class="sr-panel-foot"><span><kbd>← →</kbd>Choose</span><span><kbd>↩</kbd>Restore</span><span><kbd>esc</kbd>Close</span></div>
      </div>

      <svg class="sr-pointer" :style="pointer" viewBox="0 0 16 22" aria-hidden="true"><path d="M1.5 1.5v16.2l4.2-4 2.7 6.3 2.6-1.1-2.7-6.2h5.9Z" /></svg>
    </div>
    <figcaption class="sr-caption" aria-live="off">{{ caption }}</figcaption>
  </figure>
</template>
