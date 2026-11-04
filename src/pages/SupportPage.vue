<script setup lang="ts">
import { release } from "../data/site";

const supportEmail = "aftaab@aftaab.dev";
</script>

<template>
  <section class="support-page page-width">
    <div class="availability-pill"><span class="status-dot"></span>{{ release.available ? "Available now" : "Coming soon" }}</div>
    <h1>Support for Yard.</h1>
    <p class="support-lede">Need help getting set up, found a bug, or have an idea? Email <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a> and you’ll hear back directly.</p>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg></div>
      <div><h2>Getting started</h2><p>Move Yard to your Applications folder and open it. The first time you capture, macOS asks for Screen Recording permission. Allow it in System Settings → Privacy &amp; Security → Screen Recording, then quit and reopen Yard. If captures come back blank, check that Yard is still switched on in that list.</p></div>
    </div>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V7a5 5 0 0 1 10 0v1M5 9h2v7H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM19 9h-2v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2ZM17 16c0 2-1.5 3-4 3" /><circle cx="11.5" cy="19" r="1" /></svg></div>
      <div><h2>Requirements</h2><p>macOS 14 or later, on Apple silicon or Intel Macs. Yard works locally, requires no account, and never uploads screenshot content.</p></div>
    </div>
    <RouterLink class="support-back" to="/"><svg viewBox="0 0 20 20"><path d="M16 10H5m4-4-4 4 4 4" /></svg>Back to Yard</RouterLink>
  </section>
</template>
