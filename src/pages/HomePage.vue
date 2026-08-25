<script setup lang="ts">
import { site } from "../data/site";

const features = [
  { title: "Capture instantly", body: "Area, window, and full-display capture with global keyboard shortcuts." },
  { title: "Act from the preview", body: "Copy, drag, save, or open a capture without breaking your flow." },
  { title: "Mark up the point", body: "Focused annotation and secure redaction tools, not a miniature image editor." },
  { title: "Make it presentable", body: "Add padding, backgrounds, rounded corners, and shadows with reusable presets." },
];
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="dot-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pt-28">
      <p class="eyebrow fade-up">Native macOS app · in development</p>
      <h1 class="fade-up mt-5 max-w-4xl text-5xl leading-[1.04] sm:text-7xl">
        Capture what matters.<br />Keep it yours.
      </h1>
      <p class="fade-up mt-7 max-w-2xl text-lg leading-relaxed text-subtle sm:text-xl">
        {{ site.description }}
      </p>
      <div class="fade-up mt-9 inline-flex items-center gap-3 rounded-full border border-line bg-surface px-4 py-2 text-sm text-subtle">
        <span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
        Coming soon for macOS 14+
      </div>

      <div class="mt-16 sm:mt-20" aria-label="Illustration of Yard's floating screenshot preview">
        <div class="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl">
          <div class="absolute inset-0 capture-backdrop"></div>
          <div class="absolute inset-[12%] rounded-xl border border-dashed border-accent/70 bg-accent/5">
            <span class="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-md bg-black/80 px-2 py-1 font-mono text-xs text-white">1280 × 720</span>
          </div>
          <div class="absolute bottom-5 right-5 w-56 rounded-xl border border-white/10 bg-black/75 p-2 shadow-2xl backdrop-blur">
            <div class="aspect-video rounded-lg bg-gradient-to-br from-amber-200/80 to-amber-600/70"></div>
            <div class="mt-2 flex gap-2 text-[10px] text-white/70"><span>Copy</span><span>Save</span><span class="ml-auto">Delete</span><span>Dismiss</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="features" class="mx-auto max-w-5xl px-6 py-20">
    <p class="eyebrow">The everyday loop</p>
    <h2 class="mt-4 max-w-2xl text-3xl leading-tight sm:text-4xl">Capture → preview → annotate → copy or save.</h2>
    <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
      <article v-for="feature in features" :key="feature.title" class="bg-surface p-7">
        <h3 class="text-base text-accent-soft">{{ feature.title }}</h3>
        <p class="mt-3 text-sm leading-relaxed text-subtle">{{ feature.body }}</p>
      </article>
    </div>
  </section>

  <section id="privacy" class="mx-auto max-w-5xl px-6 py-20">
    <div class="rounded-2xl border border-accent/30 bg-surface p-8 sm:p-12">
      <p class="eyebrow">Local by design</p>
      <h2 class="mt-4 text-3xl sm:text-4xl">Your screenshots are not our business.</h2>
      <p class="mt-5 max-w-2xl leading-relaxed text-subtle">
        No account. No telemetry. No analytics SDK. No screenshot uploads. Yard uses native macOS APIs and keeps the complete capture workflow on your Mac.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-3xl px-6 py-20 text-center">
    <p class="eyebrow">One purchase</p>
    <h2 class="mt-4 text-3xl sm:text-4xl">Buy it once. Own it.</h2>
    <p class="mx-auto mt-5 max-w-xl leading-relaxed text-subtle">
      Yard is being built as a focused native utility with a one-time price—no subscription and no cloud dependency.
    </p>
    <p class="mt-8 text-sm text-muted">Development updates will be posted here as Yard approaches its first release.</p>
  </section>
</template>
