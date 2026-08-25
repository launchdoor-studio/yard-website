<script setup lang="ts">
import { site } from "./data/site";
import ThemeToggle from "./components/ThemeToggle.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
    >Skip to content</a
  >

  <header class="sticky top-0 z-40 border-b border-line-soft bg-bg/85 backdrop-blur">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
      <RouterLink to="/" class="flex items-center gap-2.5">
        <img src="/logo.png" alt="" width="24" height="24" class="rounded-md" />
        <span class="display text-sm font-bold">{{ site.name }}</span>
      </RouterLink>
      <nav class="flex items-center gap-5 text-sm text-subtle">
        <a class="hidden hover:text-accent sm:inline" href="/#features">Features</a>
        <a class="hidden hover:text-accent sm:inline" href="/#privacy">Privacy</a>
        <RouterLink class="hidden hover:text-accent sm:inline" to="/support">Support</RouterLink>
        <ThemeToggle />
      </nav>
    </div>
  </header>

  <main id="main">
    <RouterView />
  </main>

  <SiteFooter />
</template>
