<script setup lang="ts">
import { onSale, personalPlan, site } from "./data/site";
import ThemeToggle from "./components/ThemeToggle.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="page-width header-inner">
    <RouterLink to="/" class="brand" aria-label="Yard home"><img src="/logo.png" alt="" width="32" height="32" /><span>{{ site.name }}</span></RouterLink>
    <nav class="site-nav" aria-label="Main navigation"><a href="/#features">Features</a><a href="/#privacy">Privacy</a><a href="/#pricing">Pricing</a><RouterLink to="/support">Support</RouterLink></nav>
    <div class="header-actions"><ThemeToggle /><a class="header-pill" href="/#pricing">{{ onSale ? `Buy · from $${personalPlan.price}` : "Coming soon" }}</a></div>
  </div></header>
  <main id="main"><RouterView /></main><SiteFooter />
</template>
