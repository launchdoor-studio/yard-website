<script setup lang="ts">
import { release } from "../data/site";
import { releases } from "../data/releases";
import { trackDownload } from "../lib/analytics";
</script>

<template>
  <section class="support-page changelog-page page-width">
    <div class="availability-pill"><span class="status-dot"></span>Latest: version {{ release.version }}</div>
    <h1>What's new in Yard.</h1>
    <p class="support-lede">Every update, newest first. When an update is ready, Yard shows these same notes before installing it. To check now, choose Check for Updates… from the Yard icon in the menu bar.</p>
    <a v-if="release.available" class="button button-primary changelog-download" :href="release.downloadUrl" download @click="trackDownload('changelog')">Download version {{ release.version }}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5v9m-4-4 4 4 4-4M4.5 16h11" /></svg></a>

    <article v-for="(entry, i) in releases" :id="`v${entry.version}`" :key="entry.version" class="support-card changelog-entry">
      <header class="changelog-head">
        <h2>Version {{ entry.version }}<span v-if="i === 0" class="changelog-latest">Latest</span></h2>
        <time :datetime="entry.iso">{{ entry.date }}</time>
      </header>
      <p v-if="entry.summary" class="changelog-summary" v-html="entry.summary"></p>
      <!-- Our own release notes from macos/ReleaseNotes, embedded in the feed at release time. -->
      <div class="changelog-notes" v-html="entry.notesHtml"></div>
    </article>

    <RouterLink class="support-back" to="/"><svg viewBox="0 0 20 20"><path d="M16 10H5m4-4-4 4 4 4" /></svg>Back to Yard</RouterLink>
  </section>
</template>
