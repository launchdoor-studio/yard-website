<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { release, site } from "../data/site";
import PricingSection from "../components/PricingSection.vue";
import { track, trackDownload } from "../lib/analytics";
import { useSectionTracking } from "../lib/useSectionTracking";
import demoVideo from "../assets/demo/yard-demo.mp4";
import demoPoster from "../assets/demo/yard-demo-poster.jpg";
import CaptureDemo from "../components/mock/CaptureDemo.vue";
import EditorMock from "../components/mock/EditorMock.vue";
import PreviewMock from "../components/mock/PreviewMock.vue";
import stackPhoto from "../assets/mock/photo-3.jpg";
import stackWallpaper from "../assets/mock/wallpaper.jpg";

const activeMode = ref<"area" | "window" | "display">("area");
useSectionTracking();

// The demo loops on its own unless the visitor prefers reduced motion.
const demo = ref<HTMLVideoElement>();
const demoControls = ref(false);
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    demo.value?.pause();
    demoControls.value = true;
  }
});

// Shortcuts match the app's defaults in macos/Yard/Shared/CaptureTypes.swift;
// hints are the overlay's own text from CaptureSelectionCoordinator.swift.
const captureModes = [
  { id: "area", label: "Area", shortcut: "⇧ ⌘ 4", hint: "Drag to capture · Space for window · Esc to cancel" },
  { id: "window", label: "Window", shortcut: "⇧ ⌘ 5", hint: "Click a window · Space for area · Esc to cancel" },
  { id: "display", label: "Display", shortcut: "⇧ ⌘ 3", hint: "Captures the display under the pointer. Choose Display… in the menu bar picks one." },
] as const;
const activeHint = computed(() => captureModes.find((mode) => mode.id === activeMode.value)!.hint);

const features = [
  { icon: "capture", title: "Capture in an instant", body: "Grab an area, a window, one display, or all of them at once, from a shortcut or the menu bar." },
  { icon: "preview", title: "Keep your flow", body: "A quiet floating preview lets you copy, drag, save, or edit without breaking focus." },
  { icon: "edit", title: "Say what matters", body: "Crop, then add arrows, boxes, and text in a lightweight native editor." },
  { icon: "sparkle", title: "Windows that look right", body: "Window captures keep their rounded corners and the native macOS shadow, or drop it." },
];

const roadmap = ["Secure redaction", "Blur & pixelate", "Backgrounds & padding"];

</script>

<template>
  <section class="hero-shell" data-section="hero">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-copy page-width">
      <div class="availability-pill reveal reveal-1"><span class="status-dot" aria-hidden="true"></span>Native for macOS, {{ release.available ? "available now" : "coming soon" }}</div>
      <h1 class="reveal reveal-2">Screenshots,<br /><span>the Mac way.</span></h1>
      <p class="hero-lede reveal reveal-3">{{ site.description }}</p>
      <div class="hero-actions reveal reveal-4">
        <a v-if="release.available" class="button button-primary" :href="release.downloadUrl" download @click="trackDownload('hero')">Download for Mac<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5v9m-4-4 4 4 4-4M4.5 16h11" /></svg></a>
        <a v-else class="button button-primary" href="#features">See what's inside<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg></a>
        <span class="one-time-note"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.2c0 3.7-2.5 6.7-6 8.3-3.5-1.6-6-4.6-6-8.3V5l6-2.5Z" /><path d="m7.5 10 1.6 1.6 3.6-3.7" /></svg>Buy once. Own forever.</span>
      </div>
      <p v-if="release.available" class="download-note reveal reveal-4">Version {{ release.version }} for {{ release.requirements }}. <RouterLink to="/changelog">What's new</RouterLink></p>
    </div>

    <div class="product-stage page-width reveal reveal-5">
      <div class="stage-desktop"><EditorMock /></div>
    </div>
  </section>

  <section class="section page-width demo-section" data-section="demo">
    <div class="section-heading"><p class="eyebrow">See it in action</p><h2>Shortcut to clipboard<br />in seconds.</h2><p>Press ⇧⌘4, drag, mark it up, copy. This is Yard's real flow, start to finish.</p></div>
    <div class="demo-frame">
      <video ref="demo" :src="demoVideo" :poster="demoPoster" :controls="demoControls" autoplay muted loop playsinline preload="metadata" width="1600" height="1000" aria-label="Yard demo: capturing an area, opening it in the editor, drawing a box and an arrow, and copying it"></video>
    </div>
  </section>

  <section id="features" class="section page-width" data-section="features">
    <div class="section-heading"><p class="eyebrow">Everything you need. Nothing you don't.</p><h2>One smooth flow,<br />from capture to done.</h2><p>Yard stays out of sight until you need it, then puts every essential action exactly where you expect.</p></div>
    <div class="feature-grid">
      <article v-for="feature in features" :key="feature.title" class="feature-card">
        <div class="feature-icon">
          <svg v-if="feature.icon === 'capture'" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /><rect x="7" y="7" width="10" height="10" rx="2" /></svg>
          <svg v-else-if="feature.icon === 'preview'" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="15" rx="3" /><path d="m7 15 3-3 2.5 2.5L15 12l3 3M8 8.5h.01" /></svg>
          <svg v-else-if="feature.icon === 'edit'" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5 18.2 5.3a2 2 0 0 1 2.8 2.8L6.8 22.3 3.5 23l.5-3.5Z" /><path d="m15.5 8 2.8 2.8" /></svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3ZM5.5 13l.8 2.7 2.7.8-2.7.8-.8 2.7-.8-2.7-2.7-.8 2.7-.8.8-2.7ZM18 14l.7 2.3 2.3.7-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14Z" /></svg>
        </div><h3>{{ feature.title }}</h3><p>{{ feature.body }}</p>
      </article>
    </div>
    <div class="roadmap-row"><span>Coming next</span><ul><li v-for="item in roadmap" :key="item">{{ item }}</li></ul></div>
  </section>

  <section class="capture-section" data-section="capture">
    <div class="page-width capture-grid">
      <div class="capture-copy"><p class="eyebrow">Ready before you are</p><h2>Any capture.<br />One shortcut away.</h2><p>Choose your capture once. Yard remembers what happens next: copy it, save it, or send it straight to the floating preview.</p>
        <div class="mode-list" role="tablist" aria-label="Capture modes">
          <button v-for="mode in captureModes" :key="mode.id" :class="['mode-row', { active: activeMode === mode.id }]" type="button" role="tab" :aria-selected="activeMode === mode.id" @click="activeMode = mode.id; track('capture_mode_select', { mode: mode.id })"><span><i></i>{{ mode.label }}</span><kbd>{{ mode.shortcut }}</kbd></button>
        </div>
      </div>
      <div><CaptureDemo :mode="activeMode" /><p class="capture-hint">{{ activeHint }}</p></div>
    </div>
  </section>

  <section class="section page-width preview-section" data-section="preview">
    <div class="preview-stage">
      <div class="preview-stack">
        <PreviewMock size-label="960 × 640" :progress="0.18"><img :src="stackPhoto" alt="" width="480" height="320" /></PreviewMock>
        <PreviewMock size-label="1672 × 941" :progress="0.46"><img :src="stackWallpaper" alt="" width="1672" height="941" /></PreviewMock>
        <PreviewMock hovered :progress="0.8" />
      </div>
    </div>
    <div class="capture-copy"><p class="eyebrow">Right where you left it</p><h2>Every capture,<br />one click from done.</h2><p>By default, each screenshot lands as a small card in the corner of your screen. Point at it to copy or save, click it to edit, or drag it straight into Slack, Mail, or Finder. Take a few in a row and they stack up. Each one tucks itself away after 5, 10, or 30 seconds, or stays until you dismiss it. Missed one? Press ⌥⇧⌘H to see everything from the last day and bring it back.</p></div>
  </section>

  <section id="privacy" class="section page-width" data-section="privacy">
    <div class="privacy-card">
      <div class="privacy-copy"><div class="privacy-icon"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="5" y="12" width="18" height="13" rx="4" /><path d="M9 12V9a5 5 0 0 1 10 0v3M14 17v3" /></svg></div><p class="eyebrow">Private by default</p><h2>Your screenshots are<br />not our business.</h2><p>Everything happens on your Mac. No accounts, no uploads, no telemetry in the app, and no cloud dependency.</p></div>
      <div class="privacy-list">
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>100% local processing</strong><small>Your captures never leave your Mac.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No account required</strong><small>Install it and get straight to work.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No telemetry</strong><small>What you capture stays yours alone.</small></span></div>
      </div>
    </div>
  </section>

  <PricingSection />
</template>
