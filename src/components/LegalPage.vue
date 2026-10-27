<script setup lang="ts">
import { legalUpdated } from "../data/site";
defineProps<{ title: string; lede: string }>();
</script>

<template>
  <article class="legal-page page-width">
    <p class="eyebrow">Last updated {{ legalUpdated }}</p>
    <h1>{{ title }}</h1>
    <p class="support-lede">{{ lede }}</p>
    <div class="legal-body"><slot /></div>
    <RouterLink class="support-back" to="/"><svg viewBox="0 0 20 20"><path d="M16 10H5m4-4-4 4 4 4" /></svg>Back to Yard</RouterLink>
  </article>
</template>
