<script setup lang="ts">
// A still for community posts (Discord, forums): Yard's distinct features as a bento grid, no
// pricing. Rendered by scripts/render-feature.mjs at 1600 × 1120 CSS px, 2× scale.
import CaptureMock from "./CaptureMock.vue";
import PreviewMock from "../mock/PreviewMock.vue";
import photoA from "../../assets/mock/photo-5.jpg";
import photoB from "../../assets/mock/photo-3.jpg";

const ICONS = {
  redact: '<path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" /><path d="M2.5 2.5l11 11" />',
  blur: '<path class="solid" d="M8 1.8V14.5a4.6 4.6 0 0 1-4.6-4.6C3.4 7 8 1.8 8 1.8Z" /><path d="M8 1.8s4.6 5.2 4.6 8.1A4.6 4.6 0 0 1 8 14.5 4.6 4.6 0 0 1 3.4 9.9C3.4 7 8 1.8 8 1.8Z" />',
  pixelate: '<rect x="2" y="2" width="12" height="12" rx="1.5" /><path d="M6 2v12M10 2v12M2 6h12M2 10h12" />',
};
const thumbs = [
  { when: "Just now", size: "2,480 × 1,440" },
  { src: photoB, when: "2 min ago", size: "1440 × 960" },
  { src: photoA, when: "9 min ago", size: "960 × 640" },
];
</script>

<template>
  <div class="feature-image">
    <header class="fi-head">
      <img src="/logo.png" alt="" />
      <div><h1>Yard 1.2</h1><p>A native screenshot app for Mac</p></div>
      <span class="fi-new">New: Redact · Pixelate · Blur</span>
    </header>

    <div class="fi-grid">
      <!-- Redact / pixelate / blur: a before/after wipe -->
      <section class="fi-tile fi-redact">
        <div class="fi-copy">
          <h2><span class="fi-icons"><i v-for="k in ['redact', 'pixelate', 'blur'] as const" :key="k"><svg viewBox="0 0 16 16" v-html="ICONS[k]"></svg></i></span>Redact, pixelate, blur</h2>
          <p>Redact replaces the covered pixels in what you copy or save. Pixelate and blur soften the rest.</p>
        </div>
        <div class="fi-pair">
          <figure><b class="fi-tag fi-tag-before">Before</b><div class="fi-shot"><CaptureMock /></div></figure>
          <span class="fi-arrow">→</span>
          <figure><b class="fi-tag fi-tag-after">After</b><div class="fi-shot"><CaptureMock :redact="1" :pixel="1" :blur="1" /></div></figure>
        </div>
      </section>

      <!-- Stacked previews -->
      <section class="fi-tile fi-stack">
        <div class="fi-copy">
          <h2>Captures stack up</h2>
          <p>Each one waits in the corner. Hover to copy or save, drag it out, or click to edit.</p>
        </div>
        <div class="fi-desk">
          <div class="fi-cards">
            <PreviewMock size-label="960 × 640" :progress="0.3"><img :src="photoA" alt="" /></PreviewMock>
            <PreviewMock size-label="1440 × 960" :progress="0.55"><img :src="photoB" alt="" /></PreviewMock>
            <PreviewMock hovered size-label="2,480 × 1,440" :progress="0.85"><div class="fi-fit"><CaptureMock :redact="1" :pixel="1" :blur="1" /></div></PreviewMock>
          </div>
        </div>
      </section>

      <!-- Recent Captures -->
      <section class="fi-tile fi-recent">
        <div class="fi-copy">
          <h2>Recent Captures</h2>
          <p>Closed one too soon? Everything from the last 24 hours, one shortcut away.</p>
          <div class="fi-keys"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>H</kbd></div>
        </div>
        <div class="fi-panel-wrap">
          <div class="sr-panel fi-panel">
            <div class="sr-panel-head"><strong>Recent Captures</strong><span>Last 24 hours</span><em>Clear All</em></div>
            <div class="sr-thumbs">
              <div v-for="(thumb, i) in thumbs" :key="thumb.when" class="sr-thumb" :class="{ 'is-selected': i === 0 }">
                <div class="sr-thumb-image fi-thumb">
                  <img v-if="thumb.src" :src="thumb.src" alt="" />
                  <div v-else class="fi-thumb-capture"><CaptureMock :redact="1" :pixel="1" :blur="1" /></div>
                </div>
                <div class="sr-thumb-label">
                  <span v-if="i !== 0"><b>{{ thumb.when }}</b>{{ thumb.size }}</span>
                  <span v-else class="sr-restore"><svg viewBox="0 0 16 16"><path d="M6 4 3 7l3 3M3.5 7H10a3.5 3.5 0 0 1 0 7H8" /></svg>Restore</span>
                </div>
              </div>
            </div>
            <div class="sr-panel-foot"><span><kbd>← →</kbd>Choose</span><span><kbd>↩</kbd>Restore</span><span><kbd>⌫</kbd>Delete</span><span><kbd>esc</kbd>Close</span></div>
          </div>
        </div>
      </section>

      <!-- Native -->
      <section class="fi-tile fi-native">
        <h2>Native and private</h2>
        <ul>
          <li><b>AppKit + SwiftUI</b>, macOS 14+</li>
          <li><b>No account</b>, works offline</li>
          <li><b>Nothing uploaded</b>, captures stay local</li>
          <li><b>Area, window, display</b> or all displays</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style>
.feature-image *, .feature-image *::before, .feature-image *::after { transition: none !important; }
.feature-image { position: relative; width: 1600px; height: 1120px; padding: 52px 56px; overflow: hidden; background: radial-gradient(70% 60% at 30% 0%, rgba(243,165,31,.12), transparent 70%), #0d0c0b; color: #f5f4f0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif; --mac-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif; --mac-blue: #0a7aff; -webkit-font-smoothing: antialiased; }
.fi-head { display: flex; align-items: center; gap: 20px; height: 76px; }
.fi-head img { width: 76px; height: 76px; border-radius: 18px; box-shadow: 0 0 0 1px rgba(255,255,255,.08); }
.fi-head h1 { margin: 0; font-size: 44px; font-weight: 740; letter-spacing: -.04em; line-height: 1; }
.fi-head p { margin: 6px 0 0; color: #a6a59f; font-size: 21px; font-weight: 500; }
.fi-new { margin-left: auto; padding: 12px 22px; border-radius: 999px; background: rgba(243,165,31,.14); box-shadow: inset 0 0 0 1px rgba(243,165,31,.4); color: #ffbd36; font-size: 21px; font-weight: 650; }

.fi-grid { display: grid; grid-template-columns: 980px 1fr; grid-template-rows: 560px 1fr; gap: 24px; height: calc(100% - 76px - 32px); margin-top: 32px; }
.fi-tile { position: relative; overflow: hidden; border-radius: 30px; background: #171614; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); padding: 30px 34px; }
.fi-copy h2, .fi-native h2 { display: flex; align-items: center; gap: 14px; margin: 0; font-size: 34px; font-weight: 720; letter-spacing: -.035em; }
.fi-copy p { margin: 10px 0 0; color: #b4b2ab; font-size: 21px; line-height: 1.35; font-weight: 500; }
.fi-icons { display: inline-flex; gap: 6px; }
.fi-icons i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: #f3a51f; color: #1a1205; }
.fi-icons svg, .fi-icons .solid { width: 24px; height: 24px; }
.fi-icons svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.fi-icons .solid { fill: currentColor; stroke: none; }

/* before/after */
.fi-pair { position: absolute; left: 34px; right: 34px; bottom: 34px; display: flex; align-items: flex-end; justify-content: space-between; }
.fi-pair figure { margin: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.fi-shot { width: 62.8em; height: 37em; font-size: 6.8px; overflow: hidden; border-radius: .9em; font-family: var(--mac-font); color: #1d1d1f; box-shadow: 0 1.6em 3.2em rgba(0,0,0,.5); }
.fi-shot .rr-capture { box-shadow: none; }
.fi-arrow { align-self: center; margin-top: 40px; color: #f3a51f; font-size: 40px; font-weight: 700; }
.fi-tag { padding: 6px 14px; border-radius: 99px; font: 700 17px var(--mac-font); letter-spacing: .02em; }
.fi-tag-before { background: rgba(255,69,58,.16); color: #ff6b61; }
.fi-tag-after { background: rgba(243,165,31,.16); color: #ffbd36; }

/* stack */
.fi-desk { position: absolute; left: 34px; right: 34px; bottom: 34px; height: 360px; border-radius: 20px; overflow: hidden; background: #3a2420 url(../../assets/mock/wallpaper.jpg) 70% 60% / cover; box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); }
.fi-cards { position: absolute; right: 14px; bottom: 14px; display: flex; flex-direction: column; gap: .9em; font-size: 7.1px; }
.fi-fit { display: grid; place-items: center; width: 100%; height: 100%; font-size: .3567em; }

/* recent captures */
.fi-recent { display: grid; grid-template-columns: 300px 1fr; gap: 24px; align-items: center; }
.fi-recent .fi-copy { align-self: start; }
.fi-keys { display: flex; gap: 10px; margin-top: 26px; }
.fi-keys kbd { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 13px; background: linear-gradient(#2c2b29, #1d1c1a); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 5px 0 #0b0a09; color: #f5f4f0; font: 500 26px -apple-system, BlinkMacSystemFont, sans-serif; }
.fi-panel-wrap { position: relative; height: 100%; border-radius: 20px; overflow: hidden; background: #3a2420 url(../../assets/mock/wallpaper.jpg) 30% 70% / cover; }
.fi-panel { left: 50% !important; top: 50% !important; font-size: 7.9px; transform: translate(-50%, -50%); font-family: var(--mac-font); }
.fi-thumb { background: #fff; display: grid; place-items: center; filter: none !important; }
.fi-thumb-capture { font-size: .2787em; }
.sr-thumb.is-selected .sr-thumb-image { outline-color: #0a7aff; }

/* native */
.fi-native { display: flex; flex-direction: column; }
.fi-native ul { margin: 24px 0 0; padding: 0; list-style: none; display: grid; gap: 14px; }
.fi-native li { position: relative; padding-left: 28px; color: #b4b2ab; font-size: 20px; line-height: 1.3; font-weight: 500; }
.fi-native li::before { content: ""; position: absolute; left: 4px; top: .45em; width: 10px; height: 10px; border-radius: 50%; background: #f3a51f; }
.fi-native li b { color: #f5f4f0; font-weight: 650; }
.fi-url { margin-top: auto; align-self: flex-start; padding: 10px 22px; border-radius: 999px; background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); font-size: 21px; font-weight: 650; color: #f5f4f0; }
</style>
