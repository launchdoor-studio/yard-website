<script setup lang="ts">
// Dodo checkout redirects here after a purchase. Reports the purchase to analytics, and points the
// buyer at the download and their license key.
import { onBeforeUnmount, onMounted } from "vue";
import { purchase, release } from "../data/site";
import { trackCta, trackDownload, trackPurchase } from "../lib/analytics";

let robots: HTMLMetaElement | null = null;
onMounted(() => {
  robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex";
  document.head.appendChild(robots);
  trackPurchase();
});
onBeforeUnmount(() => robots?.remove());
</script>

<template>
  <section class="support-page page-width">
    <div class="availability-pill"><span class="status-dot" aria-hidden="true"></span>Order complete</div>
    <h1>Thanks for buying Yard.</h1>
    <p class="support-lede">Your license key is on its way by email from Dodo Payments, our checkout provider. Download Yard, open it, and paste the key when it asks.</p>
    <div class="hero-actions">
      <a class="button button-primary" :href="release.downloadUrl" download @click="trackDownload('thanks')">Download for Mac<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5v9m-4-4 4 4 4-4M4.5 16h11" /></svg></a>
      <span class="one-time-note">Version {{ release.version }} for {{ release.requirements }}</span>
    </div>
    <div class="support-card">
      <div class="support-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8m-3 3 2 2m-4 0 1.5 1.5" /></svg></div>
      <div><h2>Can't find your key?</h2><p>Check your spam folder, or find your key and receipt any time in your <a :href="purchase.ordersUrl" rel="noopener" @click="trackCta('orders', 'thanks')">order history</a> by signing in with the email you bought with.</p></div>
    </div>
    <RouterLink class="support-back" to="/"><svg viewBox="0 0 20 20"><path d="M16 10H5m4-4-4 4 4 4" /></svg>Back to Yard</RouterLink>
  </section>
</template>
