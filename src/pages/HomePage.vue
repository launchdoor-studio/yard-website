<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { highlight, purchase, release } from "../data/site";
import PricingSection from "../components/PricingSection.vue";
import { track, trackDownload } from "../lib/analytics";
import { useSectionTracking } from "../lib/useSectionTracking";
import demoVideo from "../assets/demo/yard-demo.mp4";
import demoPoster from "../assets/demo/yard-demo-poster.jpg";
import CaptureDemo from "../components/mock/CaptureDemo.vue";
import EditorMock from "../components/mock/EditorMock.vue";
import StackReel from "../components/mock/StackReel.vue";
import RedactReel from "../components/mock/RedactReel.vue";
import TextReel from "../components/mock/TextReel.vue";
import PreviewMock from "../components/mock/PreviewMock.vue";
import stackPhotoA from "../assets/mock/photo-5.jpg";
import stackPhotoB from "../assets/mock/photo-3.jpg";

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
  { icon: "capture", title: "Capture in an instant", body: "Grab an area, a window with its rounded corners, one display, or all of them, from a shortcut or the menu bar." },
  { icon: "preview", title: "Keep your flow", body: "Each capture waits as a card in the corner. Copy, drag, save, or edit it without breaking focus." },
  { icon: "history", title: "Never lose one", body: "Swiped one away too soon? Press ⌥⇧⌘H to see the last day's captures and bring any of them back." },
  { icon: "edit", title: "Say what matters", body: "Arrows, shapes, a pen, a highlighter, and numbered steps. Redact, blur, or pixelate anything private.", isNew: true },
  { icon: "text", title: "Copy the text", body: "Press ⇧⌘2 and drag over anything on screen. Its text lands on your clipboard, line breaks and all, read on your Mac.", isNew: true },
  { icon: "frame", title: "Ready to share", body: "Put a color, gradient, your wallpaper, or a photo behind a capture, with padding, rounded corners, and a shadow. Sized for posts." },
];

const roadmap: string[] = [];

</script>

<template>
  <section class="hero-shell" data-section="hero">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-copy page-width">
      <RouterLink v-if="release.available && highlight" class="availability-pill news-pill reveal reveal-1" :to="highlight.href"><span class="news-tag">New</span>{{ highlight.text }}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 5 12.5 10l-5 5" /></svg></RouterLink>
      <div v-else class="availability-pill reveal reveal-1"><span class="status-dot" aria-hidden="true"></span>Native for macOS, {{ release.available ? "available now" : "coming soon" }}</div>
      <h1 class="reveal reveal-2">Screenshots that<br /><span>wait for you.</span></h1>
      <p class="hero-lede reveal reveal-3">Press ⇧⌘4 and your capture waits in the corner, ready to copy, drag, or mark up. Take a few and they stack. Missed one? Everything from the last day is one shortcut away.</p>
      <div class="hero-actions reveal reveal-4">
        <a v-if="release.available" class="button button-primary" :href="release.downloadUrl" download @click="trackDownload('hero')">Download for Mac<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5v9m-4-4 4 4 4-4M4.5 16h11" /></svg></a>
        <a v-else class="button button-primary" href="#features">See what's inside<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg></a>
        <span class="one-time-note"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.2c0 3.7-2.5 6.7-6 8.3-3.5-1.6-6-4.6-6-8.3V5l6-2.5Z" /><path d="m7.5 10 1.6 1.6 3.6-3.7" /></svg>Buy once. Own forever.</span>
      </div>
      <p v-if="release.available" class="download-note reveal reveal-4">Free for {{ purchase.trialDays }} days. Version {{ release.version }} for {{ release.requirements }}. <RouterLink to="/changelog">What's new</RouterLink></p>
    </div>

    <div class="product-stage page-width reveal reveal-5">
      <div class="stage-desktop"><EditorMock :frame="1" gradient="sky" /></div>
      <!-- Captures arriving in the corner of the screen, newest at the bottom. -->
      <div class="hero-stack" aria-hidden="true">
        <PreviewMock size-label="960 × 640" :progress="0.3"><img :src="stackPhotoA" alt="" /></PreviewMock>
        <PreviewMock size-label="1440 × 960" :progress="0.55"><img :src="stackPhotoB" alt="" /></PreviewMock>
        <PreviewMock size-label="1672 × 941" :progress="0.85" />
      </div>
    </div>
  </section>

  <section class="section page-width demo-section" data-section="demo">
    <div class="section-heading"><p class="eyebrow">See it in action</p><h2>Shortcut to clipboard<br />in seconds.</h2><p>Press ⇧⌘4, drag, mark it up, add a background, copy. This is Yard's real flow, start to finish.</p></div>
    <div class="demo-frame">
      <video ref="demo" :src="demoVideo" :poster="demoPoster" :controls="demoControls" autoplay muted loop playsinline preload="metadata" width="1600" height="1000" aria-label="Yard demo: capturing an area, opening it in the editor, drawing a box and an arrow, adding a gradient background, and copying it"></video>
    </div>
  </section>

  <section id="features" class="section page-width" data-section="features">
    <div class="section-heading"><p class="eyebrow">Everything you need. Nothing you don't.</p><h2>One smooth flow,<br />from capture to done.</h2><p>Yard stays out of sight until you need it, then puts every essential action exactly where you expect.</p></div>
    <div class="feature-grid">
      <article v-for="feature in features" :key="feature.title" class="feature-card">
        <div class="feature-icon">
          <svg v-if="feature.icon === 'capture'" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /><rect x="7" y="7" width="10" height="10" rx="2" /></svg>
          <svg v-else-if="feature.icon === 'preview'" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="15" rx="3" /><path d="m7 15 3-3 2.5 2.5L15 12l3 3M8 8.5h.01" /></svg>
          <svg v-else-if="feature.icon === 'history'" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4v4.5H8" /><path d="M12 7.5V12l3 2" /></svg>
          <svg v-else-if="feature.icon === 'frame'" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="3.5" width="19" height="17" rx="3" /><rect x="7" y="8" width="10" height="8" rx="1.5" /></svg>
          <svg v-else-if="feature.icon === 'text'" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /><path d="M8 9h8M12 9v7" /></svg>
          <svg v-else-if="feature.icon === 'edit'" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5 18.2 5.3a2 2 0 0 1 2.8 2.8L6.8 22.3 3.5 23l.5-3.5Z" /><path d="m15.5 8 2.8 2.8" /></svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3ZM5.5 13l.8 2.7 2.7.8-2.7.8-.8 2.7-.8-2.7-2.7-.8 2.7-.8.8-2.7ZM18 14l.7 2.3 2.3.7-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14Z" /></svg>
        </div><h3>{{ feature.title }}<span v-if="feature.isNew" class="feature-new">New</span></h3><p>{{ feature.body }}</p>
      </article>
    </div>
    <div v-if="roadmap.length" class="roadmap-row"><span>Coming next</span><ul><li v-for="item in roadmap" :key="item">{{ item }}</li></ul></div>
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
    <StackReel />
    <div class="capture-copy"><p class="eyebrow">Right where you left it</p><h2>Every capture,<br />one click from done.</h2><p>By default, each screenshot lands as a small card in the corner of your screen. Point at it to copy or save, click it to edit, or drag it straight into Slack, Mail, or Finder. Take a few in a row and they stack up. Each one tucks itself away after 5, 10, or 30 seconds, or stays until you dismiss it. Missed one? Press ⌥⇧⌘H to see everything from the last day and bring it back.</p></div>
  </section>

  <section class="section page-width preview-section redact-section" data-section="redact">
    <div class="capture-copy"><p class="eyebrow">Hide what's private</p><h2>Redacted means<br />actually gone.</h2><p>Drag over an API key, an email, or a password and Yard covers it with a solid block. When you copy or save, the pixels underneath are replaced, so what was there isn't in the image at all. Blur and pixelate are there too, for anything that only needs softening. They obscure rather than erase, and Yard tells you so.</p></div>
    <RedactReel />
  </section>

  <section class="section page-width preview-section text-section" data-section="copy-text">
    <TextReel />
    <div class="capture-copy"><p class="eyebrow">Copy the text</p><h2>Screenshots you<br />can copy from.</h2><p>Press ⇧⌘2 and drag over an error, a table, or a slide. The words go straight to your clipboard, with line breaks, paragraphs, table columns, and code indentation kept. Yard reads them on your Mac with Apple's own text recognition, so nothing is uploaded.</p></div>
  </section>

  <section id="privacy" class="section page-width" data-section="privacy">
    <div class="privacy-card">
      <div class="privacy-copy"><div class="privacy-icon"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="5" y="12" width="18" height="13" rx="4" /><path d="M9 12V9a5 5 0 0 1 10 0v3M14 17v3" /></svg></div><p class="eyebrow">Private by default</p><h2>Your screenshots<br />stay yours.</h2><p>Everything happens on your Mac. No accounts, no uploads, no telemetry in the app, and no cloud dependency.</p></div>
      <div class="privacy-list">
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>100% local processing</strong><small>Your captures never leave your Mac.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No account required</strong><small>Install it and get straight to work.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No telemetry</strong><small>Yard doesn't report how you use it.</small></span></div>
      </div>
    </div>
  </section>

  <PricingSection />
</template>
