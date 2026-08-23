<script setup lang="ts">
import { site, release, linuxRelease } from "../data/site";
import { faq } from "../data/faq";
import YardMock from "../components/YardMock.vue";
import DownloadButton from "../components/DownloadButton.vue";
import FeatureGrid from "../components/FeatureGrid.vue";
import ThemeSwatches from "../components/ThemeSwatches.vue";
import ShortcutTable from "../components/ShortcutTable.vue";

</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div class="dot-grid pointer-events-none absolute inset-0" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
      <p class="eyebrow fade-up">macOS and Linux · beta {{ release.version }}</p>
      <h1 class="fade-up mt-5 text-4xl leading-[1.1] sm:text-6xl">
        Run your whole agent<br class="hidden sm:block" />
        fleet in one window.
      </h1>
      <p class="fade-up mt-6 max-w-xl text-lg leading-relaxed text-subtle">
        {{ site.description }}
      </p>
      <div class="fade-up mt-9 flex flex-wrap items-center gap-3">
        <DownloadButton platform="macos" />
        <DownloadButton platform="linux" variant="secondary" />
        <a
          :href="site.github"
          class="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm text-text transition-colors hover:bg-hover"
          >View source</a
        >
      </div>
      <p class="mt-4 text-xs text-muted">
        {{ release.requirements }} · {{ linuxRelease.requirements }} · free and MIT licensed
      </p>

      <div class="mt-14 sm:mt-20">
        <YardMock />
      </div>
    </div>
  </section>

  <!-- The problem -->
  <section class="mx-auto max-w-5xl px-6 py-20">
    <p class="eyebrow">The problem</p>
    <h2 class="mt-4 max-w-2xl text-2xl leading-snug sm:text-3xl">
      Coding agents run for minutes at a time. So you run several. Then you lose track of them.
    </h2>
    <div class="mt-10 grid gap-8 sm:grid-cols-3">
      <div>
        <h3 class="text-sm text-accent">One agent isn't the unit anymore</h3>
        <p class="mt-2 text-sm leading-relaxed text-subtle">
          A single agent leaves you waiting. Two or three keep you working — but only if they are
          all visible at once.
        </p>
      </div>
      <div>
        <h3 class="text-sm text-accent">Generic tabs lose the thread</h3>
        <p class="mt-2 text-sm leading-relaxed text-subtle">
          Twelve identical tabs in a normal terminal tell you nothing about which project you are
          in or what is still running.
        </p>
      </div>
      <div>
        <h3 class="text-sm text-accent">Setting up costs more than the work</h3>
        <p class="mt-2 text-sm leading-relaxed text-subtle">
          Opening panes, cd-ing into folders and starting four agents by hand, every morning, is
          its own small chore.
        </p>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="mx-auto max-w-5xl px-6 py-20">
    <p class="eyebrow">What's in it</p>
    <h2 class="mt-4 text-2xl sm:text-3xl">A real terminal, arranged for agents.</h2>
    <div class="mt-10">
      <FeatureGrid />
    </div>
  </section>

  <!-- Themes -->
  <section class="mx-auto max-w-5xl px-6 py-20">
    <p class="eyebrow">Appearance</p>
    <h2 class="mt-4 text-2xl sm:text-3xl">Fifteen themes, and it follows your system.</h2>
    <p class="mt-4 max-w-xl leading-relaxed text-subtle">
      Cursor Dark and Light are the defaults. Chrome colors come from each theme's real palette
      without remapping the ANSI colors your TUIs depend on.
    </p>
    <div class="mt-10">
      <ThemeSwatches />
    </div>
  </section>

  <!-- Shortcuts -->
  <section class="mx-auto max-w-3xl px-6 py-20">
    <p class="eyebrow">Keyboard</p>
    <h2 class="mt-4 text-2xl sm:text-3xl">Hands stay where they are.</h2>
    <div class="mt-10">
      <ShortcutTable />
    </div>
  </section>

  <!-- Install -->
  <section id="download" class="mx-auto max-w-3xl px-6 py-20">
    <div class="rounded-xl border border-line bg-surface p-8">
      <p class="eyebrow">Install</p>
      <h2 class="mt-4 text-2xl sm:text-3xl">Download the beta.</h2>
      <p class="mt-4 leading-relaxed text-subtle">
        Layouts, sessions and theming work day to day. It is still a beta, so expect sharp edges.
      </p>

      <div class="mt-8 flex flex-wrap gap-3">
        <DownloadButton platform="macos" />
        <DownloadButton platform="linux" variant="secondary" />
      </div>

      <dl class="mt-8 space-y-2.5 font-mono text-xs text-muted">
        <div class="flex gap-3">
          <dt class="w-20 flex-none">macOS</dt>
          <dd class="min-w-0 break-all text-subtle">{{ release.file }} · {{ release.requirements }}</dd>
        </div>
        <div class="flex gap-3">
          <dt class="w-20 flex-none">Linux</dt>
          <dd class="min-w-0 break-all text-subtle">
            {{ linuxRelease.file }} · {{ linuxRelease.requirements }}
          </dd>
        </div>
        <div class="flex gap-3">
          <dt class="w-20 flex-none">SHA-256</dt>
          <dd class="min-w-0 break-all text-subtle">{{ release.sha256 }}</dd>
        </div>
      </dl>

      <div class="mt-8 rounded-lg border border-line-soft bg-bg p-5">
        <h3 class="text-sm">macOS first launch will show a warning</h3>
        <p class="mt-2 text-sm leading-relaxed text-subtle">
          The macOS build is code-signed but not yet notarized by Apple, so macOS asks before opening it.
          Drag Yard to Applications, then right-click it and choose <strong>Open</strong>, and
          confirm once. You only do this the first time. Linux installs from a .deb or from source
          with <code>./scripts/install-and-launch.sh</code>.
        </p>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="mx-auto max-w-3xl px-6 py-20">
    <p class="eyebrow">Questions</p>
    <h2 class="mt-4 text-2xl sm:text-3xl">The honest answers.</h2>
    <div class="mt-10 overflow-hidden rounded-xl border border-line">
      <details
        v-for="(item, index) in faq"
        :key="item.q"
        class="group bg-surface"
        :class="index > 0 && 'border-t border-line-soft'"
      >
        <summary class="cursor-pointer list-none px-5 py-4 text-sm transition-colors hover:bg-hover">
          <span class="mr-3 text-accent" aria-hidden="true">+</span>{{ item.q }}
        </summary>
        <p class="px-5 pb-5 pl-11 text-sm leading-relaxed text-subtle">{{ item.a }}</p>
      </details>
    </div>
  </section>
</template>
