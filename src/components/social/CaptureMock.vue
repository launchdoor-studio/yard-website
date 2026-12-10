<script setup lang="ts">
// The captured page from RedactReel (a made-up account settings screen), with Yard's three
// privacy tools drawn over it. Each effect's 0–1 value is how far its drag has grown.
// Sized in em: 62.8 × 37em, so a parent's font-size scales the whole capture.
import { onMounted, ref, watch } from "vue";
import { EMAIL, KEY, PHONE, type Region } from "./geometry";

const props = withDefaults(defineProps<{
  redact?: number; pixel?: number; blur?: number;
  /** Blur strength, 0–1 of the full radius. */
  blurAmount?: number;
  /** Pixelation columns across the email cell: fewer is coarser. */
  cols?: number;
  /** Redaction "slam": vertical overshoot, 0 at rest. */
  slam?: number;
}>(), { redact: 0, pixel: 0, blur: 0, blurAmount: 1, cols: 30, slam: 0 });

const box = (r: Region, k: number) => ({
  left: `${r.x}em`, top: `${r.y}em`, width: `${r.w * k}em`, height: `${r.h}em`,
  visibility: (k > 0 ? "visible" : "hidden") as "visible" | "hidden",
});

// Real pixelation: the email drawn at full size once, averaged down to `cols` blocks, scaled
// back up with nearest-neighbour.
let source: HTMLCanvasElement | undefined;
const sourceCanvas = () => {
  if (source) return source;
  source = document.createElement("canvas");
  source.width = 600; source.height = 128; // 15 × 3.2em at 40px per em
  const c = source.getContext("2d")!;
  c.fillStyle = "#fff"; c.fillRect(0, 0, 600, 128);
  c.fillStyle = "#1d1d1f";
  c.font = '700 64px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
  c.textBaseline = "middle";
  c.fillText("maya@example.com", 0, 66);
  return source;
};
const pixels = ref<HTMLCanvasElement>();
const small = typeof document === "undefined" ? undefined : document.createElement("canvas");
const draw = () => {
  const out = pixels.value;
  if (!out || !small) return;
  const cols = Math.max(4, Math.round(props.cols));
  small.width = cols; small.height = Math.max(2, Math.round((cols * EMAIL.h) / EMAIL.w));
  const s = small.getContext("2d")!;
  s.imageSmoothingQuality = "high";
  s.drawImage(sourceCanvas(), 0, 0, small.width, small.height);
  const o = out.getContext("2d")!;
  o.imageSmoothingEnabled = false;
  o.drawImage(small, 0, 0, out.width, out.height);
};
onMounted(draw);
watch(() => props.cols, draw, { flush: "post" });
</script>

<template>
  <div class="sc-capture rr-capture">
    <div class="rr-page-head"><span class="rr-avatar">MO</span><div><b>Account</b><span>Workspace settings</span></div></div>
    <div class="rr-row" style="top: 9em"><span>Name</span><b>Maya Okafor</b></div>
    <div class="rr-row" style="top: 14.4em"><span>Email</span><b>maya@example.com</b></div>
    <div class="rr-row" style="top: 20em"><span>Phone</span><b>+1 (555) 013-2847</b></div>
    <div class="rr-row" style="top: 25.6em"><span>API key</span><b class="rr-mono">sk_live_51Nf7Qz2XkP9vRt3Lm8</b></div>
    <div class="rr-row" style="top: 31.2em"><span>Plan</span><b>Team · 5 seats</b></div>

    <div class="rr-effect" :style="box(EMAIL, pixel)"><canvas ref="pixels" width="600" height="128" :style="{ width: `${EMAIL.w}em`, height: `${EMAIL.h}em`, display: 'block' }"></canvas></div>
    <div class="rr-effect rr-blur" :style="box(PHONE, blur)">
      <span :style="{ width: `${PHONE.w}em`, height: `${PHONE.h}em`, paddingLeft: 0, filter: `blur(${0.55 * blurAmount}em)` }"><b>+1 (555) 013-2847</b></span>
    </div>
    <div class="rr-effect rr-redaction" :style="{ ...box(KEY, redact), transform: `scaleY(${1 + slam})` }"></div>
    <slot />
  </div>
</template>

<style>
.sc-capture { position: relative !important; left: 0 !important; top: 0 !important; flex: none; }
</style>
