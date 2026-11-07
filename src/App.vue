<script setup lang="ts">
import { onSale, personalPlan, site } from "./data/site";
import ThemeToggle from "./components/ThemeToggle.vue";
import SiteFooter from "./components/SiteFooter.vue";
import ConsentBar from "./components/ConsentBar.vue";
import { trackCta } from "./lib/analytics";
import { jumpHome } from "./lib/homeAnchor";

// Header clicks: which nav link, and the Buy pill (it scrolls to pricing; begin_checkout fires there).
const navClick = (event: MouseEvent) => {
  const link = (event.target as HTMLElement).closest("a");
  if (link) trackCta("nav", "header", { label: link.textContent?.trim() });
};
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="page-width header-inner">
    <RouterLink to="/" class="brand" aria-label="Yard home"><img src="/logo.png" alt="" width="32" height="32" /><span>{{ site.name }}</span></RouterLink>
    <nav class="site-nav" aria-label="Main navigation" @click="navClick"><a href="/#features" @click="jumpHome($event, '#features')">Features</a><a href="/#privacy" @click="jumpHome($event, '#privacy')">Privacy</a><a href="/#pricing" @click="jumpHome($event, '#pricing')">Pricing</a><RouterLink to="/support">Support</RouterLink></nav>
    <div class="header-actions"><ThemeToggle /><a class="header-pill" href="/#pricing" @click="trackCta('header_buy', 'header'); jumpHome($event, '#pricing')">{{ onSale ? `Buy from $${personalPlan.price}` : "Coming soon" }}</a></div>
  </div></header>
  <main id="main"><RouterView /></main><SiteFooter /><ConsentBar />
</template>
