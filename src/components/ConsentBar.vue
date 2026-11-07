<script setup lang="ts">
// Asks for analytics consent, but only where the law requires it (CONSENT_COUNTRIES). Everyone else
// never sees it; GA's own region defaults in lib/analytics.ts back this up if the lookup fails.
import { onMounted } from "vue";
import { analyticsEnabled, CONSENT_COUNTRIES, consentBarOpen, setConsent, storedConsent } from "../lib/analytics";

async function visitorCountry(): Promise<string | null> {
  // ?geo=DE previews the bar anywhere except the live site.
  const forced = new URLSearchParams(location.search).get("geo");
  if (forced && location.hostname !== "tryyard.app") return forced.toUpperCase();
  if (!analyticsEnabled) return null;
  try {
    const response = await fetch("/api/geo", { cache: "no-store" });
    if (!response.ok) return null;
    return ((await response.json()) as { country?: string }).country ?? null;
  } catch {
    return null;
  }
}

onMounted(async () => {
  const forced = new URLSearchParams(location.search).has("geo") && location.hostname !== "tryyard.app";
  if (storedConsent() && !forced) return;
  const country = await visitorCountry();
  if (country && CONSENT_COUNTRIES.includes(country)) consentBarOpen.value = true;
});
</script>

<template>
  <div v-if="consentBarOpen" class="consent-bar" role="region" aria-label="Cookie consent">
    <p>We use analytics cookies to understand how people find and use this site. <RouterLink to="/privacy">Privacy Policy</RouterLink></p>
    <div class="consent-actions">
      <button type="button" class="button consent-decline" @click="setConsent(false)">Decline</button>
      <button type="button" class="button button-primary" @click="setConsent(true)">Accept</button>
    </div>
  </div>
</template>
