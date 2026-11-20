<script setup lang="ts">
import { site } from "../data/site";
import { analyticsEnabled, consentBarOpen, trackCta } from "../lib/analytics";
import { jumpHome } from "../lib/homeAnchor";

const navClick = (event: MouseEvent) => {
  const link = (event.target as HTMLElement).closest("a");
  if (link) trackCta("nav", "footer", { label: link.textContent?.trim() });
};
</script>
<template><footer class="site-footer"><div class="page-width footer-inner">
  <div class="footer-top">
    <div class="footer-brand"><img src="/logo.png" alt="" width="28" height="28" /><div><strong>{{ site.name }}</strong><span>Native screenshots for macOS.</span></div></div>
    <nav aria-label="Footer navigation" data-title="Product" @click="navClick"><a href="/#features" @click="jumpHome($event, '#features')">Features</a><a href="/#privacy" @click="jumpHome($event, '#privacy')">Privacy</a><RouterLink to="/changelog">What's new</RouterLink><RouterLink to="/support">Support</RouterLink></nav>
  </div>
  <div class="footer-bottom">
    <p>Made with care by <a :href="site.studio.url">{{ site.studio.name }}</a>.</p>
    <nav aria-label="Legal" data-title="Legal"><RouterLink to="/privacy">Privacy Policy</RouterLink><RouterLink to="/terms">Terms</RouterLink><RouterLink to="/refunds">Refunds</RouterLink><RouterLink to="/upgrades">Upgrades</RouterLink><button v-if="analyticsEnabled" type="button" class="footer-link-button" @click="consentBarOpen = true">Cookie settings</button></nav>
  </div>
</div></footer></template>
