<script setup lang="ts">
// Social cut for Yard 1.2: Redact, Pixelate, Blur, then Recent Captures and Restore.
// Every frame is a pure function of `t`, so scripts/record-social.mjs can render it frame by
// frame. Two formats: tall (1080 × 1350, feeds) and wide (1920 × 1080).
// The editor and panel reuse the site's mocks (rr-*, sr-*, PreviewMock), which mirror the app.
import { computed } from "vue";
import CaptureMock from "./CaptureMock.vue";
import PreviewMock from "../mock/PreviewMock.vue";
import photoA from "../../assets/mock/photo-5.jpg";
import photoB from "../../assets/mock/photo-3.jpg";
import { EMAIL, KEY, PHONE, type Region } from "./geometry";
import { FORMATS } from "./timeline";

const props = defineProps<{ t: number; format: "tall" | "wide" }>();
const t = computed(() => props.t);
const wide = computed(() => props.format === "wide");
const size = computed(() => FORMATS[props.format]);

// ---- timing helpers -------------------------------------------------------------------------
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const span = (a: number, b: number, e = inOut) => e(clamp01((t.value - a) / (b - a)));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const spring = (a: number, d = 0.55) => {
  const x = clamp01((t.value - a) / d);
  return x === 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(7 * x);
};
const within = (a: number, b: number) => t.value >= a && t.value < b;

// ---- layout per format ----------------------------------------------------------------------
const L = computed(() =>
  wide.value
    ? { visual: { x: 790, y: 60, w: 1080, h: 960 }, text: { x: 110, y: 0, w: 640, h: 1080, size: 92, sub: 34 }, fa: 13, fb: 13, keys: 150 }
    : { visual: { x: 30, y: 470, w: 1020, h: 850 }, text: { x: 76, y: 96, w: 930, h: 370, size: 90, sub: 34 }, fa: 12.6, fb: 12.4, keys: 160 },
);

// ---- scene A: the editor --------------------------------------------------------------------
// World: 80 × 60em, the RedactReel stage. The capture sits at (8.6, 13).
const AT = { x: 8.6, y: 13 };
const world = (r: Region) => ({ x: r.x + AT.x, y: r.y + AT.y, w: r.w, h: r.h });
const wKey = world(KEY), wEmail = world(EMAIL), wPhone = world(PHONE);
const mid = (r: Region) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

// Camera keys: [time, centre x, centre y, zoom, tilt x, tilt y] (centre in world em).
type Cam = [number, number, number, number, number, number];
const camKeys: Cam[] = [
  [0, 40, 33, 1.12, 16, -12],
  [2.5, 40, 31.5, 1.22, 5, -4],
  [3.0, 40, 30, 1.0, 0, 0],
  [3.15, 40, 30, 1.0, 0, 0],
  [3.6, mid(wKey).x, mid(wKey).y, 2.3, 0, 0],
  [4.95, mid(wKey).x + 0.4, mid(wKey).y, 2.42, 0, 0],
  [5.4, mid(wEmail).x + 1, mid(wEmail).y + 1.2, 2.75, 0, 0],
  [6.55, mid(wEmail).x + 1.3, mid(wEmail).y + 1.2, 2.88, 0, 0],
  [7.0, mid(wPhone).x + 1, mid(wPhone).y, 2.75, 0, 0],
  [8.3, mid(wPhone).x + 1.3, mid(wPhone).y, 2.88, 0, 0],
  [8.85, 40, 31, 1.0, 0, 0],
  [10.4, 40, 31, 1.05, 0, 0],
];
const camera = computed(() => {
  let i = 0;
  while (i < camKeys.length - 2 && t.value >= camKeys[i + 1][0]) i++;
  const a = camKeys[i], b = camKeys[i + 1];
  const k = inOut(clamp01((t.value - a[0]) / (b[0] - a[0])));
  const v = a.map((n, j) => mix(n, b[j], k));
  // The redaction lands with a short shake.
  const shake = within(4.1, 4.45) ? (1 - (t.value - 4.1) / 0.35) * 0.18 : 0;
  return { cx: v[1] + Math.sin(t.value * 95) * shake, cy: v[2] + Math.cos(t.value * 80) * shake, z: v[3], rx: v[4], ry: v[5] };
});
const sceneA = computed(() => {
  const out = span(10.0, 10.3);
  const { cx, cy, z, rx, ry } = camera.value;
  const { w, h } = L.value.visual;
  return {
    hidden: out >= 1,
    wrap: { opacity: 1 - out, transform: `scale(${mix(1, 0.9, out)})` },
    world: {
      fontSize: `${L.value.fa}px`,
      transform: `translate(${w / 2}px, ${h / 2}px) perspective(1800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${z}) translate(${-cx}em, ${-cy}em)`,
    },
  };
});
const chrome = computed(() => ({ opacity: span(2.5, 2.9) }));

// Hook: the three private values are flagged on the bare capture.
const flags = computed(() =>
  ([[wKey, -0.3, "API key"], [wEmail, 0.42, "Email"], [wPhone, 0.66, "Phone"]] as const).map(([r, at, label]) => {
    const k = clamp01(spring(at, 0.4));
    const pulse = label === "API key" ? 0.5 + 0.5 * Math.sin(t.value * 9) : 0.4;
    return {
      label,
      style: {
        left: `${r.x - 0.7}em`, top: `${r.y - 0.5}em`, width: `${r.w + 1.4}em`, height: `${r.h + 1}em`,
        opacity: clamp01((t.value - at) / 0.12) * (1 - span(2.35, 2.65)),
        transform: `scale(${mix(1.3, 1, k)})`,
        boxShadow: `0 0 ${mix(0.6, 1.6, pulse)}em rgba(255,69,58,${mix(0.35, 0.7, pulse)})`,
      },
    };
  }),
);

// Pointer path in world em: [start, end, from, to]; it rests where it stopped.
type P = { x: number; y: number };
const tool = (i: number): P => ({ x: 6.8 + i * 3.8, y: 8.5 });
const from = (r: Region): P => ({ x: r.x, y: r.y + 0.2 });
const to = (r: Region): P => ({ x: r.x + r.w, y: r.y + r.h });
const homeA: P = { x: 46, y: 47 };
const copyButton: P = { x: 63.8, y: 54.5 };
const movesA: [number, number, P, P][] = [
  [2.7, 3.0, homeA, tool(4)],
  [3.12, 3.55, tool(4), from(wKey)],
  [3.6, 4.1, from(wKey), to(wKey)],
  [4.95, 5.4, to(wKey), from(wEmail)],
  [5.45, 5.85, from(wEmail), to(wEmail)],
  [6.55, 7.0, to(wEmail), from(wPhone)],
  [7.05, 7.45, from(wPhone), to(wPhone)],
  [8.35, 9.1, to(wPhone), copyButton],
];
const walk = (moves: [number, number, P, P][], home: P) => {
  let p = home;
  for (const [a, b, f, g] of moves) {
    if (t.value < a) break;
    const k = span(a, b);
    p = { x: mix(f.x, g.x, k), y: mix(f.y, g.y, k) };
  }
  return p;
};
const pointerA = computed(() => {
  const p = walk(movesA, homeA);
  const drag = [[3.6, 4.1], [5.45, 5.85], [7.05, 7.45]].some(([a, b]) => within(a, b));
  const pressed = drag || [3.05, 9.25].some((c) => within(c, c + 0.15));
  return { left: `${p.x}em`, top: `${p.y}em`, opacity: clamp01((t.value - 2.6) / 0.15) * (1 - span(9.7, 9.95)), transform: `scale(${pressed ? 0.86 : 1})` };
});

const activeTool = computed(() => {
  if (within(3.05, 4.2)) return "redact";
  if (within(4.95, 5.9)) return "pixelate";
  if (within(6.55, 7.5)) return "blur";
  return "select";
});
const slamK = computed(() => (within(4.1, 4.4) ? Math.sin(((t.value - 4.1) / 0.3) * Math.PI) * 0.22 : 0));
const effects = computed(() => {
  const step = [5.85, 5.95, 6.05, 6.15].filter((s) => t.value >= s).length;
  return {
    redact: span(3.6, 4.1, (x) => x),
    pixel: span(5.45, 5.85, (x) => x),
    blur: span(7.05, 7.45, (x) => x),
    cols: [72, 54, 42, 34, 30][step],
    blurAmount: t.value < 7.45 ? 0.3 : mix(0.3, 1, span(7.45, 7.85)),
    slam: slamK.value,
  };
});
const flash = computed(() => (within(4.1, 4.3) ? 0.35 * (1 - (t.value - 4.1) / 0.2) : 0));
const selection = computed(() => {
  const r = within(4.15, 4.95) ? wKey : within(6.2, 6.55) ? wEmail : within(7.85, 8.35) ? wPhone : null;
  return r ? { left: `${r.x - 0.5}em`, top: `${r.y - 0.5}em`, width: `${r.w + 1}em`, height: `${r.h + 1}em` } : null;
});
const copied = computed(() => t.value >= 9.3);
const copyPressed = computed(() => within(9.25, 9.4));
const canUndo = computed(() => t.value >= 4.1);

// ---- scene B: the desktop corner and Recent Captures ----------------------------------------
// World: 80 × 64em, the StackReel stage.
const sceneB = computed(() => {
  const inK = span(10.0, 10.4), out = span(13.75, 14.1);
  const { w, h } = L.value.visual;
  const fb = L.value.fb;
  return {
    hidden: inK <= 0 || out >= 1,
    style: {
      fontSize: `${fb}px`,
      left: `${(w - 80 * fb) / 2}px`, top: `${(h - 64 * fb) / 2}px`,
      opacity: inK * (1 - out),
      transform: `scale(${mix(1.08, 1, inK) * mix(1, 0.9, out) * mix(1, 1.04, span(10.4, 13.75, (x) => x))})`,
    },
  };
});
// The edited capture sits in the corner, is swiped away, then restored.
const card = computed(() => {
  const back = t.value >= 12.45;
  if (back) {
    const k = spring(12.45, 0.6);
    return { hidden: false, style: { opacity: clamp01((t.value - 12.45) / 0.15), transform: `scale(${mix(0.85, 1, k)})` }, progress: 1 - clamp01((t.value - 12.45) / 6) };
  }
  const s = span(10.4, 10.75);
  return { hidden: s >= 1, style: { opacity: 1 - s, transform: `translateX(${s * 32}em)` }, progress: 0.55 - clamp01((t.value - 10) / 6) * 0.3 };
});
const keys = computed(() => {
  const k = span(10.75, 11.0, outExpo), out = span(11.3, 11.45);
  return ["⌥", "⇧", "⌘", "H"].map((glyph, i) => {
    const at = 10.95 + i * 0.05;
    const down = within(at, 11.28);
    return {
      glyph,
      style: {
        opacity: clamp01((t.value - 10.75 - i * 0.04) / 0.12) * (1 - out),
        transform: `translateY(${mix(40, 0, clamp01(span(10.75 + i * 0.04, 11.0 + i * 0.04, outExpo))) + (down ? 10 : 0)}px) scale(${mix(1, 0.85, out)})`,
      },
      down,
      k,
    };
  });
});
const panel = computed(() => {
  const k = span(11.3, 11.55, outExpo) * (1 - span(12.35, 12.55));
  return { hidden: k <= 0.001, style: { opacity: k, transform: `scale(${mix(0.94, 1, k)})` } };
});
const restorePressed = computed(() => within(12.25, 12.4));
const homeB: P = { x: 48, y: 52 };
const restoreAt: P = { x: 20.5, y: 35.6 };
const pointerB = computed(() => {
  const p = walk([[11.62, 12.15, homeB, restoreAt]], homeB);
  return { left: `${p.x}em`, top: `${p.y}em`, opacity: clamp01((t.value - 11.5) / 0.15) * (1 - span(12.5, 12.65)), transform: `scale(${restorePressed.value ? 0.86 : 1})` };
});
const thumbs = [
  { when: "Just now", size: "2,480 × 1,440" },
  { src: photoB, when: "2 min ago", size: "1440 × 960" },
  { src: photoA, when: "9 min ago", size: "960 × 640" },
];
const keyPx = computed(() => L.value.keys);
const keysBox = computed(() => {
  const v = L.value.visual;
  return { left: `${v.x}px`, top: `${v.y + v.h / 2 - keyPx.value / 2}px`, width: `${v.w}px` };
});

// ---- headlines ------------------------------------------------------------------------------
type Line = { html: string; at: number; icon?: "redact" | "pixelate" | "blur" };
type Slot = { from: number; to: number; lines: Line[]; wideLines?: Line[]; subs?: { html: string; from: number; to: number }[]; list?: boolean };
const slots: Slot[] = [
  {
    from: -1, to: 2.55,
    lines: [{ html: "Your screenshot has", at: -1 }, { html: 'your <em class="sc-red">API key</em> in it.', at: -1 }],
    wideLines: [{ html: "Your screenshot", at: -1 }, { html: 'has your <em class="sc-red">API key</em>', at: -1 }, { html: "in it.", at: -1 }],
  },
  {
    from: 2.85, to: 8.35, list: true,
    lines: [{ html: "Redact.", at: 3.05, icon: "redact" }, { html: "Pixelate.", at: 4.95, icon: "pixelate" }, { html: "Blur.", at: 6.55, icon: "blur" }],
    subs: [
      { html: "Covered pixels are replaced when you copy or save.", from: 3.85, to: 4.95 },
      { html: "Pixelate or blur what only needs softening.", from: 5.5, to: 8.35 },
    ],
  },
  { from: 8.45, to: 10.0, lines: [{ html: "Copy it.", at: 8.5 }, { html: 'Post it<span class="sc-amber">.</span>', at: 9.3 }] },
  { from: 10.05, to: 11.25, lines: [{ html: "Closed it", at: 10.05 }, { html: "too soon?", at: 10.15 }] },
  {
    from: 11.3, to: 12.4,
    lines: [{ html: "Recent", at: 11.3 }, { html: "Captures.", at: 11.38 }],
    subs: [{ html: "<b>⌥⇧⌘H</b> opens everything from the last 24 hours.", from: 11.5, to: 12.4 }],
  },
  {
    from: 12.45, to: 13.75,
    lines: [{ html: 'Restore<span class="sc-amber">.</span>', at: 12.45 }],
    subs: [{ html: "Back in the corner, ready to copy, save or drag.", from: 12.6, to: 13.75 }],
  },
];
const ICONS = {
  redact: '<path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" /><path d="M2.5 2.5l11 11" />',
  blur: '<path class="solid" d="M8 1.8V14.5a4.6 4.6 0 0 1-4.6-4.6C3.4 7 8 1.8 8 1.8Z" /><path d="M8 1.8s4.6 5.2 4.6 8.1A4.6 4.6 0 0 1 8 14.5 4.6 4.6 0 0 1 3.4 9.9C3.4 7 8 1.8 8 1.8Z" />',
  pixelate: '<rect x="2" y="2" width="12" height="12" rx="1.5" /><path d="M6 2v12M10 2v12M2 6h12M2 10h12" />',
  recent: '<circle cx="8" cy="8" r="6.2" /><path d="M8 4.6V8l2.4 1.6" />',
};
const headlines = computed(() =>
  slots
    .filter((s) => t.value >= s.from && t.value < s.to + 0.01)
    .map((s) => {
      const out = span(s.to - 0.22, s.to);
      const lines = (wide.value && s.wideLines) || s.lines;
      const shown = lines.filter((l) => t.value >= l.at);
      const all = s.list && t.value >= 7.85;
      return {
        key: s.from,
        style: { opacity: 1 - out, transform: `translateY(${-out * 40}px)` },
        lines: shown.map((l, i) => {
          const k = outExpo(clamp01((t.value - l.at) / 0.5));
          const next = shown[i + 1];
          const active = !s.list || all || !next;
          return {
            ...l,
            inner: { transform: `translateY(${(1 - k) * 105}%)` },
            style: { opacity: active ? 1 : mix(1, 0.28, clamp01((t.value - (next?.at ?? 0)) / 0.25)) },
            iconSvg: l.icon ? ICONS[l.icon] : "",
            iconStyle: { transform: `scale(${mix(0.4, 1, spring(l.at + 0.05, 0.5))}) rotate(${mix(-25, 0, k)}deg)` },
          };
        }),
        subs: (s.subs ?? [])
          .filter((u) => within(u.from, u.to + 0.01))
          .map((u) => {
            const k = outExpo(clamp01((t.value - u.from) / 0.45));
            const o = s.to - u.to < 0.05 ? 0 : span(u.to - 0.2, u.to);
            return { html: u.html, style: { opacity: k * (1 - o), transform: `translateY(${(1 - k) * 24}px)` } };
          }),
      };
    }),
);

// ---- end card -------------------------------------------------------------------------------
const cta = computed(() => {
  const at = 13.85;
  const k = (d: number, dur = 0.5) => outExpo(clamp01((t.value - at - d) / dur));
  const rise = (d: number) => ({ opacity: k(d), transform: `translateY(${(1 - k(d)) * 40}px)` });
  return {
    hidden: t.value < at,
    bg: { opacity: clamp01((t.value - at + 0.1) / 0.3) },
    icon: { opacity: k(0.05, 0.25), transform: `scale(${mix(0.5, 1, spring(at + 0.05, 0.7))})` },
    name: rise(0.2),
    chips: ["redact", "blur", "pixelate", "recent"].map((id, i) => ({
      id, label: { redact: "Redact", blur: "Blur", pixelate: "Pixelate", recent: "Recent Captures" }[id]!,
      svg: ICONS[id as keyof typeof ICONS],
      style: { opacity: k(0.45 + i * 0.08), transform: `translateY(${(1 - k(0.45 + i * 0.08)) * 30}px) scale(${mix(0.9, 1, k(0.45 + i * 0.08))})` },
    })),
    price: rise(0.9),
    url: { ...rise(1.05), boxShadow: `0 0 ${mix(20, 60, 0.5 + 0.5 * Math.sin((t.value - at) * 3))}px rgba(243,165,31,.35)` },
    glow: { transform: `translate(-50%, -50%) scale(${mix(0.8, 1.1, span(at, 17.5, (x) => x))})` },
  };
});
</script>

<template>
  <div class="social-reel" :class="`is-${format}`" :style="{ width: `${size.width}px`, height: `${size.height}px` }">
    <div class="sc-glow"></div>

    <!-- Visual area -->
    <div class="sc-visual" :style="{ left: `${L.visual.x}px`, top: `${L.visual.y}px`, width: `${L.visual.w}px`, height: `${L.visual.h}px` }">
      <!-- Scene A: the editor -->
      <div v-if="!sceneA.hidden" class="sc-scene" :style="sceneA.wrap">
        <div class="sc-world" :style="sceneA.world">
          <div class="rr-window" :style="chrome">
            <div class="rr-titlebar"><span class="me-lights"><i></i><i></i><i></i></span>Edit Screenshot</div>
            <div class="rr-toolbar">
              <span :class="['rr-btn', { 'is-active': activeTool === 'select' }]"><svg viewBox="0 0 16 16"><path class="solid" d="M4 2.2v10.6l2.6-2.4 1.7 3.9 1.6-.7-1.7-3.8h3.6Z" /></svg></span>
              <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M4.5 1.5v9.5a.5.5 0 0 0 .5.5h9.5M1.5 4.5H11a.5.5 0 0 1 .5.5v9.5" /></svg></span>
              <span class="rr-btn"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" /></svg></span>
              <span class="rr-btn"><svg viewBox="0 0 16 16"><rect x="2" y="3.5" width="12" height="9" rx="1.2" /></svg></span>
              <span :class="['rr-btn', { 'is-active': activeTool === 'redact' }]"><svg viewBox="0 0 16 16" v-html="ICONS.redact"></svg></span>
              <span :class="['rr-btn', { 'is-active': activeTool === 'blur' }]"><svg viewBox="0 0 16 16" v-html="ICONS.blur"></svg></span>
              <span :class="['rr-btn', { 'is-active': activeTool === 'pixelate' }]"><svg viewBox="0 0 16 16" v-html="ICONS.pixelate"></svg></span>
              <span class="rr-btn rr-text">Aa</span>
              <span class="rr-divider"></span>
              <span :class="['rr-btn', { 'is-disabled': !canUndo }]"><svg viewBox="0 0 16 16"><path d="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H8" /></svg></span>
              <span class="rr-btn is-disabled"><svg viewBox="0 0 16 16"><path d="m10.5 3 3 3-3 3M13.5 6h-7a4 4 0 0 0 0 8H8" /></svg></span>
              <span :class="['rr-btn', { 'is-disabled': !selection }]"><svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.2a1 1 0 0 0 1 .8h4.6a1 1 0 0 0 1-.8L12 4M6.8 6.5v5M9.2 6.5v5" /></svg></span>
            </div>
            <div class="rr-canvas"></div>
            <div class="rr-footer">
              <span class="rr-size">2,480 × 1,440 px</span>
              <span v-if="copied" class="rr-copied"><svg viewBox="0 0 16 16"><circle class="solid" cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.8-4" /></svg>Copied</span>
              <span class="rr-push rr-done">Done</span>
              <span class="rr-push rr-copy" :class="{ 'is-pressed': copyPressed }"><svg viewBox="0 0 16 16"><rect x="5.5" y="5" width="7.5" height="9" rx="1.4" /><path d="M10.5 5V3.4A1.4 1.4 0 0 0 9.1 2H4.4A1.4 1.4 0 0 0 3 3.4v6.2A1.4 1.4 0 0 0 4.4 11h1.1" /></svg>Copy</span>
              <span class="rr-push rr-save"><svg viewBox="0 0 16 16"><path d="M5.5 5.5H4A1.5 1.5 0 0 0 2.5 7v5.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V7A1.5 1.5 0 0 0 12 5.5h-1.5M8 1.5v8m0 0-2.5-2.5M8 9.5 10.5 7" /></svg>Save…</span>
            </div>
          </div>

          <div class="sc-at" :style="{ left: `${AT.x}em`, top: `${AT.y}em` }">
            <CaptureMock v-bind="effects" />
          </div>

          <div v-for="f in flags" :key="f.label" class="sc-flag" :style="f.style"><span>{{ f.label }}</span></div>
          <div v-if="selection" class="rr-selection" :style="selection"></div>
          <svg class="sr-pointer sc-pointer" :style="pointerA" viewBox="0 0 16 22"><path d="M1.5 1.5v16.2l4.2-4 2.7 6.3 2.6-1.1-2.7-6.2h5.9Z" /></svg>
        </div>
        <div class="sc-flash" :style="{ opacity: flash }"></div>
      </div>

      <!-- Scene B: the desktop corner and Recent Captures -->
      <div v-if="!sceneB.hidden" class="sc-desk" :style="sceneB.style">
        <div v-if="!card.hidden" class="sr-card" :style="{ bottom: '1.6em', right: '1.6em', ...card.style }">
          <PreviewMock size-label="2,480 × 1,440" :progress="card.progress">
            <div class="sc-fit"><CaptureMock :redact="1" :pixel="1" :blur="1" /></div>
          </PreviewMock>
        </div>

        <div v-if="!panel.hidden" class="sr-panel" :style="panel.style">
          <div class="sr-panel-head"><strong>Recent Captures</strong><span>Last 24 hours</span><em>Clear All</em></div>
          <div class="sr-thumbs">
            <div v-for="(thumb, i) in thumbs" :key="thumb.when" class="sr-thumb" :class="{ 'is-selected': i === 0 }">
              <div class="sr-thumb-image sc-thumb">
                <img v-if="thumb.src" :src="thumb.src" alt="" />
                <div v-else class="sc-thumb-capture"><CaptureMock :redact="1" :pixel="1" :blur="1" /></div>
              </div>
              <div class="sr-thumb-label">
                <span v-if="i !== 0"><b>{{ thumb.when }}</b>{{ thumb.size }}</span>
                <span v-else class="sr-restore" :class="{ 'is-pressed': restorePressed }">
                  <svg viewBox="0 0 16 16"><path d="M6 4 3 7l3 3M3.5 7H10a3.5 3.5 0 0 1 0 7H8" /></svg>Restore
                </span>
              </div>
            </div>
          </div>
          <div class="sr-panel-foot"><span><kbd>← →</kbd>Choose</span><span><kbd>↩</kbd>Restore</span><span><kbd>⌫</kbd>Delete</span><span><kbd>esc</kbd>Close</span></div>
        </div>

        <svg class="sr-pointer sc-pointer" :style="pointerB" viewBox="0 0 16 22"><path d="M1.5 1.5v16.2l4.2-4 2.7 6.3 2.6-1.1-2.7-6.2h5.9Z" /></svg>
      </div>
    </div>

    <!-- ⌥⇧⌘H, big, over the desktop -->
    <div v-if="t >= 10.7 && t < 11.5" class="sc-keys" :style="keysBox">
      <kbd v-for="k in keys" :key="k.glyph" :class="{ 'is-down': k.down }" :style="{ ...k.style, width: `${keyPx}px`, height: `${keyPx}px`, fontSize: `${keyPx * 0.42}px` }">{{ k.glyph }}</kbd>
    </div>

    <!-- Headlines -->
    <div class="sc-text" :style="{ left: `${L.text.x}px`, top: `${L.text.y}px`, width: `${L.text.w}px`, height: `${L.text.h}px`, fontSize: `${L.text.size}px` }">
      <div v-for="h in headlines" :key="h.key" class="sc-slot" :style="h.style">
        <div v-for="line in h.lines" :key="line.html" class="sc-line" :style="line.style">
          <span class="sc-line-inner" :style="line.inner">
            <span v-if="line.icon" class="sc-icon" :style="line.iconStyle"><svg viewBox="0 0 16 16" v-html="line.iconSvg"></svg></span><span v-html="line.html"></span>
          </span>
        </div>
        <div class="sc-subs" :style="{ fontSize: `${L.text.sub}px` }">
          <p v-for="s in h.subs" :key="s.html" :style="s.style" v-html="s.html"></p>
        </div>
      </div>
    </div>

    <!-- End card -->
    <div v-if="!cta.hidden" class="sc-cta" :style="cta.bg">
      <div class="sc-cta-glow" :style="cta.glow"></div>
      <div class="sc-cta-stack">
        <img class="sc-cta-icon" src="/logo.png" alt="" :style="cta.icon" />
        <h2 :style="cta.name">Yard for Mac</h2>
        <div class="sc-chips">
          <span v-for="c in cta.chips" :key="c.id" class="sc-chip" :style="c.style"><svg viewBox="0 0 16 16" v-html="c.svg"></svg>{{ c.label }}</span>
        </div>
        <p class="sc-price" :style="cta.price">$19 once. No subscription.</p>
        <span class="sc-url" :style="cta.url">tryyard.app</span>
      </div>
    </div>
  </div>
</template>

<style>
.social-reel *, .social-reel *::before, .social-reel *::after { transition: none !important; animation: none !important; }
.social-reel { position: relative; overflow: hidden; background: #0d0c0b; color: #f5f4f0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif; --mac-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif; --mac-blue: #0a7aff; -webkit-font-smoothing: antialiased; }
.sc-glow { position: absolute; inset: 0; background: radial-gradient(80% 55% at 50% 100%, rgba(243,165,31,.16), transparent 70%), radial-gradient(60% 40% at 0% 0%, rgba(243,165,31,.07), transparent 70%); }
.is-wide .sc-glow { background: radial-gradient(60% 80% at 75% 55%, rgba(243,165,31,.15), transparent 70%), radial-gradient(40% 60% at 0% 0%, rgba(243,165,31,.06), transparent 70%); }

.sc-visual { position: absolute; -webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent), linear-gradient(to bottom, transparent, #000 5%, #000 95%, transparent); -webkit-mask-composite: source-in; mask-composite: intersect; }
.sc-scene { position: absolute; inset: 0; transform-origin: 50% 50%; }
.sc-world { position: absolute; left: 0; top: 0; width: 80em; height: 60em; transform-origin: 0 0; font-family: var(--mac-font); color: #1d1d1f; letter-spacing: 0; }
.sc-at { position: absolute; }
.sc-at .rr-capture { box-shadow: 0 1.2em 3em rgba(0,0,0,.45); }
.sc-flash { position: absolute; inset: 0; background: #fff; pointer-events: none; }
.sc-flag { position: absolute; border: .22em solid #ff453a; border-radius: .6em; }
.sc-flag span { position: absolute; left: -.22em; bottom: calc(100% + .35em); padding: .2em .6em; border-radius: .4em; background: #ff453a; color: #fff; font: 700 1em var(--mac-font); text-transform: uppercase; letter-spacing: .06em; white-space: nowrap; }
.sc-pointer { z-index: 3; transform-origin: 10% 7%; }
.rr-btn.is-active { background: var(--mac-blue); color: #fff; }
.rr-btn.is-disabled { opacity: .35; }
.rr-copy.is-pressed { filter: brightness(.85); transform: scale(.96); }

.sc-desk { position: absolute; width: 80em; height: 64em; overflow: hidden; border-radius: 2.4em; background: #3a2420 url(../../assets/mock/wallpaper.jpg) 70% 60% / cover; box-shadow: 0 0 0 1px rgba(255,255,255,.08), 0 3em 6em -2em rgba(0,0,0,.7); font-family: var(--mac-font); transform-origin: 50% 50%; }
.sc-fit { display: grid; place-items: center; width: 100%; height: 100%; font-size: .3567em; }
.sc-thumb { background: #fff; display: grid; place-items: center; filter: none !important; }
.sc-thumb-capture { font-size: .2787em; }
.sr-thumb.is-selected .sr-thumb-image { outline-color: #0a7aff; }

.sc-keys { position: absolute; display: flex; justify-content: center; gap: 22px; z-index: 5; }
.sc-keys kbd { display: grid; place-items: center; border-radius: 26px; background: linear-gradient(#2c2b29, #1d1c1a); color: #f5f4f0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif; font-weight: 500; box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 10px 0 #0b0a09, 0 18px 40px rgba(0,0,0,.6); }
.sc-keys kbd.is-down { background: linear-gradient(#f6b33a, #e59a14); color: #1a1205; box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 0 0 #0b0a09, 0 0 60px rgba(243,165,31,.6); }

.sc-text { position: absolute; z-index: 4; }
.sc-slot { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; }
.is-tall .sc-slot { justify-content: flex-end; }
.sc-line { overflow: hidden; padding-bottom: .08em; margin-bottom: -.08em; line-height: 1.02; font-weight: 720; letter-spacing: -.042em; white-space: nowrap; }
.sc-line-inner { display: inline-flex; align-items: center; gap: .3em; }
.sc-red { color: #ff453a; font-style: normal; }
.sc-amber { color: #f3a51f; }
.sc-icon { display: grid; place-items: center; width: .82em; height: .82em; border-radius: .2em; background: #f3a51f; color: #1a1205; }
.sc-icon svg { width: .52em; height: .52em; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.sc-icon .solid, .sc-chip .solid { fill: currentColor; stroke: none; }
.sc-subs { position: relative; height: 2.8em; margin-top: .7em; }
.sc-subs p { position: absolute; inset: 0 0 auto; margin: 0; color: #b4b2ab; font-weight: 500; line-height: 1.3; letter-spacing: -.01em; }
.sc-subs b { color: #f5f4f0; font-weight: 650; }
.is-tall .sc-subs { height: 1.4em; }

.sc-cta { position: absolute; inset: 0; z-index: 10; display: grid; place-items: center; background: #0d0c0b; }
.sc-cta-glow { position: absolute; left: 50%; top: 50%; width: 1400px; height: 1100px; background: radial-gradient(closest-side, rgba(243,165,31,.22), rgba(243,165,31,.05) 55%, transparent); }
.sc-cta-stack { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; }
.sc-cta-icon { width: 210px; height: 210px; border-radius: 48px; box-shadow: 0 30px 60px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.08); }
.sc-cta h2 { margin: 44px 0 0; font-size: 112px; line-height: 1; font-weight: 740; letter-spacing: -.06em; }
.sc-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; max-width: 860px; margin-top: 40px; }
.sc-chip { display: inline-flex; align-items: center; gap: 12px; padding: 14px 24px; border-radius: 999px; background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); font-size: 32px; font-weight: 600; letter-spacing: -.01em; }
.sc-chip svg { width: 30px; height: 30px; color: #f3a51f; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.sc-price { margin: 44px 0 0; color: #c9c7c0; font-size: 42px; font-weight: 550; letter-spacing: -.02em; }
.sc-url { margin-top: 30px; padding: 18px 40px; border-radius: 999px; background: #f3a51f; color: #1a1205; font-size: 46px; font-weight: 700; letter-spacing: -.02em; }
.is-wide .sc-cta-icon { width: 170px; height: 170px; border-radius: 40px; }
.is-wide .sc-cta h2 { margin-top: 32px; font-size: 104px; }
.is-wide .sc-chips { max-width: 1200px; margin-top: 32px; }
.is-wide .sc-price { margin-top: 34px; }
</style>
