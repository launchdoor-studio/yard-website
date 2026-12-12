<script setup lang="ts">
// The Copy Text story, looping: ⇧⌘2, drag over an error in a terminal, Yard copies the text, then
// it's pasted into an issue with its line breaks and indentation. The overlay hint and the toast
// use the app's own wording (CaptureSelectionCoordinator.drawHint, AppCoordinator.showToast).
// Every frame is a pure function of `t`; the component drives `t` itself while it's on screen.
// Geometry is in em: the stage is 80 × 60em (font-size 1.25cqw).
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const LOOP = 12;
// Server render and reduced motion show the finished frame: the pasted error.
const t = ref(9);

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const span = (a: number, b: number) => ease(clamp01((t.value - a) / (b - a)));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const between = (a: number, b: number) => t.value >= a && t.value < b;

type P = { x: number; y: number };
// The terminal's lines. The selection covers the error and its two "at" lines.
const lines = [
  "$ npm test",
  "",
  "  ● Cart › applies the discount",
  "",
  "    TypeError: discount.rate is undefined",
  "      at applyDiscount (src/cart.ts:42:18)",
  "      at Object.<anonymous> (src/cart.test.ts:17:5)",
  "",
  "Tests:  1 failed, 11 passed, 12 total",
];
// What Yard copies: the lines as they were, indentation kept relative to the first.
const copied = ["TypeError: discount.rate is undefined", "  at applyDiscount (src/cart.ts:42:18)", "  at Object.<anonymous> (src/cart.test.ts:17:5)"];

// Text starts at x 6.4em, the first line's top at 9em, 2.4em apart; a mono character is ~.69em.
const selStart: P = { x: 8.4, y: 18.3 };
const selEnd: P = { x: 45, y: 26.4 };
const home: P = { x: 64, y: 22 };
const field: P = { x: 52, y: 46 };
const aside: P = { x: 69, y: 53 };

// Pointer path: [start, end, from, to]; it rests where it stopped.
const moves: [number, number, P, P][] = [
  [1.3, 1.9, home, selStart],
  [2.0, 3.0, selStart, selEnd],
  [5.6, 6.3, selEnd, field],
  [7.5, 8.1, field, aside],
  [10.6, 11.4, aside, home],
];
const pointer = computed(() => {
  let p = home;
  for (const [a, b, from, to] of moves) {
    if (t.value < a) break;
    const k = span(a, b);
    p = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
  }
  return { left: `${p.x}em`, top: `${p.y}em`, opacity: 1 - span(11.4, 11.8) };
});
// Picking an area shows a crosshair, as macOS does.
const selecting = computed(() => between(1.0, 3.1));
const pressed = computed(() => between(2.0, 3.0) || between(6.4, 6.55));

// ⇧⌘2 starts Copy Text; ⌘V pastes.
const keys = computed(() => {
  if (between(0.3, 1.5)) return { labels: ["⇧", "⌘", "2"], pressed: between(0.7, 0.95), opacity: 1 - span(1.2, 1.5) };
  if (between(6.6, 7.9)) return { labels: ["⌘", "V"], pressed: between(7.0, 7.25), opacity: 1 - span(7.6, 7.9) };
  return null;
});

const overlay = computed(() => (between(0.85, 3.25) ? 1 - span(3.05, 3.25) : 0));
const selection = computed(() => {
  if (!between(2.0, 3.25)) return null;
  const k = span(2.0, 3.0);
  return { left: `${selStart.x}em`, top: `${selStart.y}em`, width: `${(selEnd.x - selStart.x) * k}em`, height: `${(selEnd.y - selStart.y) * k}em` };
});
const toast = computed(() => (between(3.2, 5.6) ? { opacity: span(3.2, 3.45) * (1 - span(5.3, 5.6)), transform: `translate(-50%, ${(1 - span(3.2, 3.45)) * 1.2}em)` } : null));

// The issue window comes forward, and the text lands when ⌘V is pressed.
const issue = computed(() => {
  const k = span(4.9, 5.5) * (1 - span(10.8, 11.4));
  return { opacity: k, transform: `translateY(${(1 - k) * 2}em) scale(${0.97 + 0.03 * k})`, visibility: (k > 0 ? "visible" : "hidden") as "visible" | "hidden" };
});
const focused = computed(() => t.value >= 6.45);
const pasted = computed(() => t.value >= 7.1);

const captions = [
  { from: 0, to: 3.2, text: "Press ⇧⌘2 and drag over any text." },
  { from: 3.2, to: 6.8, text: "Yard reads it on your Mac and copies it." },
  { from: 6.8, to: 12, text: "Paste it anywhere, line breaks and indentation intact." },
];
const caption = computed(() => captions.find((c) => t.value >= c.from && t.value < c.to)?.text ?? captions[0].text);

// Play only while on screen; hold the finished frame for reduced motion.
const root = ref<HTMLElement>();
let frame = 0, last = 0, observer: IntersectionObserver | undefined;
const tick = (now: number) => {
  if (last) t.value = (t.value + Math.min(0.05, (now - last) / 1000)) % LOOP;
  last = now;
  frame = requestAnimationFrame(tick);
};
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // ?text=2.5 freezes the loop at that second, for checking frames.
  const frozen = Number(new URLSearchParams(location.search).get("text"));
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
  <figure ref="root" class="text-reel">
    <div class="tr-stage" role="img" aria-label="Yard's Copy Text: ⇧⌘2, a drag over an error in a terminal, a 'Copied 3 lines of text' message, then the error pasted into an issue with its line breaks and indentation.">
      <!-- A terminal with a failing test. -->
      <div class="tr-terminal" aria-hidden="true">
        <div class="tr-term-bar"><span class="me-lights"><i></i><i></i><i></i></span><span>cart — zsh</span></div>
        <div class="tr-term-body"><span v-for="(line, i) in lines" :key="i" :class="{ 'tr-fail': i === 4, 'tr-dim': i === 5 || i === 6, 'tr-prompt': i === 0 }">{{ line || " " }}</span></div>
      </div>

      <!-- An issue form in a browser, where the text is pasted. -->
      <div class="tr-issue" :style="issue" aria-hidden="true">
        <div class="tr-issue-bar"><span class="me-lights"><i></i><i></i><i></i></span><span class="tr-url">tracker.example.com/issues/new</span></div>
        <div class="tr-issue-body">
          <b class="tr-issue-title">New issue</b>
          <span class="tr-label">Title</span>
          <div class="tr-input">Discount test fails on checkout</div>
          <span class="tr-label">Description</span>
          <div class="tr-input tr-area" :class="{ 'is-focused': focused }">
            <template v-if="pasted"><span v-for="line in copied" :key="line">{{ line }}</span></template>
            <span v-else class="tr-placeholder">Paste the error here<i v-if="focused" class="tr-caret"></i></span>
          </div>
        </div>
      </div>

      <div v-if="overlay" class="tr-overlay" :style="{ opacity: overlay }" aria-hidden="true">
        <div v-if="selection" class="tr-selection" :style="selection"></div>
        <div v-else class="tr-dim-all"></div>
        <span class="tr-hint">Drag over text to copy it · Space for window · Esc to cancel</span>
      </div>

      <div v-if="toast" class="tr-toast" :style="toast" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" /><path d="m4.9 8.2 2 2 4.1-4.3" /></svg>Copied 3 lines of text</div>

      <div v-if="keys" class="sr-keys tr-keys" :class="{ 'is-pressed': keys.pressed }" :style="{ opacity: keys.opacity }" aria-hidden="true"><kbd v-for="k in keys.labels" :key="k">{{ k }}</kbd></div>

      <svg v-if="selecting" class="tr-crosshair" :style="pointer" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1v18M1 10h18" /></svg>
      <svg v-else class="sr-pointer tr-pointer" :class="{ 'is-pressed': pressed }" :style="pointer" viewBox="0 0 16 22" aria-hidden="true"><path d="M1.5 1.5v16.2l4.2-4 2.7 6.3 2.6-1.1-2.7-6.2h5.9Z" /></svg>
    </div>
    <figcaption class="sr-caption" aria-live="off">{{ caption }}</figcaption>
  </figure>
</template>
