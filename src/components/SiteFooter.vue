<script setup lang="ts">import { site } from "../data/site";</script>
<template><footer class="site-footer"><div class="page-width footer-inner">
  <div class="footer-brand"><img src="/logo.png" alt="" width="28" height="28" /><div><strong>{{ site.name }}</strong><span>Native screenshots for macOS.</span></div></div>
  <nav aria-label="Footer navigation"><a href="/#features">Features</a><a href="/#privacy">Privacy</a><RouterLink to="/support">Support</RouterLink></nav>
  <div class="footer-meta"><nav aria-label="Legal"><RouterLink to="/privacy">Privacy Policy</RouterLink><RouterLink to="/terms">Terms</RouterLink><RouterLink to="/refunds">Refunds</RouterLink></nav><p>Made with care by <a :href="site.studio.url">{{ site.studio.name }}</a>.</p></div>
</div></footer></template>
