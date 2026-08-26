<script setup lang="ts">
import { ref } from "vue";
import { site } from "../data/site";

const activeMode = ref<"area" | "window" | "screen">("area");

const captureModes = [
  { id: "area", label: "Area", shortcut: "⌘ ⇧ 4" },
  { id: "window", label: "Window", shortcut: "⌘ ⇧ 5" },
  { id: "screen", label: "Screen", shortcut: "⌘ ⇧ 6" },
] as const;

const features = [
  { icon: "capture", title: "Capture in an instant", body: "Grab an area, a window, or the whole display with shortcuts that are always ready." },
  { icon: "preview", title: "Keep your flow", body: "A quiet floating preview lets you copy, drag, save, or edit without breaking focus." },
  { icon: "edit", title: "Say what matters", body: "Add arrows, text, highlights, and secure redaction in a lightweight native editor." },
  { icon: "sparkle", title: "Make it beautiful", body: "Turn raw captures into polished images with backgrounds, padding, and soft shadows." },
];
</script>

<template>
  <section class="hero-shell">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-copy page-width">
      <div class="availability-pill reveal reveal-1"><span class="status-dot" aria-hidden="true"></span>Native for macOS · Coming soon</div>
      <h1 class="reveal reveal-2">Screenshots,<br /><span>the Mac way.</span></h1>
      <p class="hero-lede reveal reveal-3">{{ site.description }}</p>
      <div class="hero-actions reveal reveal-4">
        <a class="button button-primary" href="#features">See what’s inside<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg></a>
        <span class="one-time-note"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.2c0 3.7-2.5 6.7-6 8.3-3.5-1.6-6-4.6-6-8.3V5l6-2.5Z" /><path d="m7.5 10 1.6 1.6 3.6-3.7" /></svg>Buy once. Own forever.</span>
      </div>
    </div>

    <div class="product-stage page-width reveal reveal-5" aria-label="A preview of Yard running on macOS">
      <div class="ambient-orb ambient-orb-one" aria-hidden="true"></div><div class="ambient-orb ambient-orb-two" aria-hidden="true"></div>
      <div class="mac-window">
        <div class="window-bar">
          <div class="traffic-lights" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="window-title"><img src="/logo.png" alt="" /> Screenshot 2026-08-26 at 9.41.18 AM</div>
        </div>
        <div class="editor-toolbar" aria-hidden="true">
          <div class="toolbar-tools">
            <span class="native-tool selected"><svg viewBox="0 0 18 18"><path d="m4 3 10 6.4-4.5 1L7 15 4 3Z" /></svg></span>
            <span class="native-tool"><svg viewBox="0 0 18 18"><path d="M4 4v4M4 4h4M14 4v4M14 4h-4M4 14v-4M4 14h4M14 14v-4M14 14h-4" /></svg></span>
            <span class="native-tool"><svg viewBox="0 0 18 18"><path d="M3.5 14.5 14.5 3.5M9.5 3.5h5v5" /></svg></span>
            <span class="native-tool"><svg viewBox="0 0 18 18"><rect x="3.5" y="4" width="11" height="10" rx="1.5" /></svg></span>
            <span class="native-tool text-tool">T</span>
          </div>
          <span class="toolbar-separator"></span>
          <div class="toolbar-history"><span class="native-tool"><svg viewBox="0 0 18 18"><path d="M6 5H3v-3M3.4 5a6 6 0 1 1-.2 7" /></svg></span><span class="native-tool disabled"><svg viewBox="0 0 18 18"><path d="M12 5h3v-3M14.6 5a6 6 0 1 0 .2 7" /></svg></span></div>
          <span class="toolbar-separator"></span>
          <div class="toolbar-colors"><i class="active"></i><i></i><i></i><i></i><i></i></div>
          <div class="stroke-picker">Medium <svg viewBox="0 0 12 12"><path d="m3 5 3 3 3-3" /></svg></div>
          <span class="tool-hint">Select and drag annotations</span>
        </div>
        <div class="editor-canvas">
          <div class="captured-window">
            <div class="captured-titlebar"><div class="mini-lights"><i></i><i></i><i></i></div><span>Launch Plan</span><svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10" /></svg></div>
            <div class="captured-app">
              <aside class="captured-sidebar">
                <strong>Northstar</strong>
                <span class="side-active"><i></i>Overview</span><span><i></i>Tasks</span><span><i></i>Files</span><span><i></i>Notes</span>
                <small>WORKSPACES</small><span><b class="avatar-dot"></b>Launch team</span>
              </aside>
              <div class="captured-content">
                <div class="capture-breadcrumb">Projects&nbsp; / &nbsp;Summer launch</div>
                <div class="capture-heading-row"><div><h3>Launch checklist</h3><p>Everything the team needs before release.</p></div><button>Share</button></div>
                <div class="progress-row"><span><i></i></span><strong>8 of 10 complete</strong><small>80%</small></div>
                <div class="task-list">
                  <div><i class="check done"></i><span><strong>Final QA pass</strong><small>Completed by Mia</small></span><em>Done</em></div>
                  <div><i class="check done"></i><span><strong>Update release notes</strong><small>Completed by Arjun</small></span><em>Done</em></div>
                  <div class="annotated-task"><i class="check"></i><span><strong>Approve App Store build</strong><small>Waiting for final review</small></span><em>Ready for review</em></div>
                </div>
              </div>
            </div>
            <svg class="annotation-arrow" viewBox="0 0 160 95" aria-hidden="true"><path d="M10 76C48 44 81 33 137 29" /><path d="m119 16 19 13-16 18" /></svg>
            <div class="annotation-box" aria-hidden="true"></div>
          </div>
        </div>
        <div class="editor-footer" aria-hidden="true">
          <span class="image-size">1440 × 900 px</span><span class="footer-spacer"></span>
          <span class="mac-button">Done</span><span class="mac-button"><svg viewBox="0 0 16 16"><rect x="6" y="5" width="7" height="8" rx="1.5" /><path d="M10.5 5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h2" /></svg>Copy</span><span class="mac-button primary"><svg viewBox="0 0 16 16"><path d="M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 12.5h10" /></svg>Save…</span>
        </div>
      </div>
      <div class="floating-preview">
        <div class="preview-thumb"><div class="thumb-page"><i></i><i></i><i></i></div></div>
        <div class="preview-actions">
          <span><svg viewBox="0 0 18 18"><path d="M4 13.5 13.2 4.3a1.4 1.4 0 0 1 2 2L6 15.5 3.5 16l.5-2.5Z" /></svg>Edit</span>
          <span><svg viewBox="0 0 18 18"><rect x="6" y="6" width="8" height="8" rx="1.5" /><path d="M12 6V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1" /></svg>Copy</span>
          <span><svg viewBox="0 0 18 18"><path d="M9 3v8m0 0 3-3M9 11 6 8M4 14h10" /></svg>Save</span>
          <i></i>
          <button aria-label="Delete"><svg viewBox="0 0 18 18"><path d="M4 5h10M7 5V3.5h4V5M6 7v7M9 7v7M12 7v7M5 5l.7 11h6.6L13 5" /></svg></button>
          <button aria-label="Dismiss"><svg viewBox="0 0 18 18"><path d="m5 5 8 8m0-8-8 8" /></svg></button>
        </div>
      </div>
    </div>
  </section>

  <section id="features" class="section page-width">
    <div class="section-heading"><p class="eyebrow">Everything you need. Nothing you don’t.</p><h2>One smooth flow,<br />from capture to done.</h2><p>Yard stays out of sight until you need it, then puts every essential action exactly where you expect.</p></div>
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
  </section>

  <section class="capture-section">
    <div class="page-width capture-grid">
      <div class="capture-copy"><p class="eyebrow">Ready before you are</p><h2>Any capture.<br />One shortcut away.</h2><p>Choose your capture once. Yard remembers what happens next—copy it, save it, or send it straight to the floating preview.</p>
        <div class="mode-list" role="tablist" aria-label="Capture modes">
          <button v-for="mode in captureModes" :key="mode.id" :class="['mode-row', { active: activeMode === mode.id }]" type="button" role="tab" :aria-selected="activeMode === mode.id" @click="activeMode = mode.id"><span><i></i>{{ mode.label }}</span><kbd>{{ mode.shortcut }}</kbd></button>
        </div>
      </div>
      <div class="capture-demo" :data-mode="activeMode">
        <div class="desktop-menubar"><span>●</span><span>Yard</span><i></i><span>Wed 9:41</span></div>
        <div class="desktop-folder folder-one"><i></i><span>Projects</span></div><div class="desktop-folder folder-two"><i></i><span>Images</span></div>
        <div class="selection-box"><span class="selection-size">{{ activeMode === 'screen' ? '2560 × 1664' : activeMode === 'window' ? '1440 × 900' : '1280 × 720' }}</span><i v-for="n in 8" :key="n"></i></div>
        <div class="capture-cursor" aria-hidden="true"><svg viewBox="0 0 28 34"><path d="M3 2.5v24l6.3-6.1 4 9.6 4-1.8-4-9.4h8.8L3 2.5Z" /></svg></div>
      </div>
    </div>
  </section>

  <section id="privacy" class="section page-width">
    <div class="privacy-card">
      <div class="privacy-copy"><div class="privacy-icon"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="5" y="12" width="18" height="13" rx="4" /><path d="M9 12V9a5 5 0 0 1 10 0v3M14 17v3" /></svg></div><p class="eyebrow">Private by default</p><h2>Your screenshots are<br />not our business.</h2><p>Everything happens on your Mac. No accounts, no uploads, no tracking, and no cloud dependency.</p></div>
      <div class="privacy-list">
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>100% local processing</strong><small>Your captures never leave your Mac.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No account required</strong><small>Install it and get straight to work.</small></span></div>
        <div><svg viewBox="0 0 20 20"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg><span><strong>No telemetry</strong><small>What you capture stays yours alone.</small></span></div>
      </div>
    </div>
  </section>

  <section class="ownership-section page-width">
    <img src="/logo.png" alt="Yard app icon" width="96" height="96" /><p class="eyebrow">A small app with a simple deal</p><h2>Buy it once.<br />Keep it forever.</h2><p>No subscription to remember. No account to maintain. Just a focused, native Mac app that is yours.</p><div class="launch-chip"><span class="status-dot"></span>In development for macOS 14+</div>
  </section>
</template>
