<script setup lang="ts">
import { site } from "../data/site";
</script>

<template>
  <footer class="rule mt-24">
    <div class="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        Yard is a product of
        <a class="text-subtle underline underline-offset-4 hover:text-accent" :href="site.studio.url">{{ site.studio.name }}</a>.
      </p>
      <nav class="flex flex-wrap gap-5">
        <a class="hover:text-accent" href="/#features">Features</a>
        <a class="hover:text-accent" href="/#privacy">Privacy</a>
        <RouterLink class="hover:text-accent" to="/support">Support</RouterLink>
      </nav>
    </div>
  </footer>
</template>
