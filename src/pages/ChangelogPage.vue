<script setup lang="ts">
import { releases } from "../data/releases";
import { site } from "../data/site";
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-20">
    <h1 class="text-3xl">Changelog</h1>
    <p class="mt-4 text-subtle">
      Every release also lives on
      <a class="underline underline-offset-4 hover:text-accent" :href="site.releases">GitHub</a>.
    </p>

    <article v-for="entry in releases" :key="entry.tag" class="rule mt-12 pt-8">
      <div class="flex flex-wrap items-baseline gap-3">
        <h2 class="text-xl">{{ entry.version }}</h2>
        <time class="text-xs text-muted">{{ entry.date }}</time>
      </div>
      <p class="mt-2 text-subtle">{{ entry.summary }}</p>
      <ul class="mt-4 space-y-2 text-sm leading-relaxed text-subtle">
        <li v-for="change in entry.changes" :key="change">· {{ change }}</li>
      </ul>
    </article>
  </section>
</template>
