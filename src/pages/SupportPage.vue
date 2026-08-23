<script setup lang="ts">
import { site } from "../data/site";
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-20">
    <h1 class="text-3xl">Support</h1>
    <p class="mt-4 leading-relaxed text-subtle">
      Yard is a one-person project in beta. The fastest way to get something fixed is to open an
      issue with what you did, what happened, and your macOS or Linux version.
    </p>
    <p class="mt-6">
      <a
        class="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-on-accent"
        :href="site.issues"
        >Open an issue on GitHub</a
      >
    </p>
    <h2 class="mt-14 text-xl">Known limits in the beta</h2>
    <ul class="mt-4 space-y-2 text-sm leading-relaxed text-subtle">
      <li>· Apple silicon only. There is no Intel or universal build yet.</li>
      <li>· Signed but not notarized, so Gatekeeper warns on first launch.</li>
      <li>· Linux Mint 21+ / Ubuntu 22.04+ from source or a local .deb.</li>
      <li>· Windows is not supported.</li>
      <li>· Some upgrades change the terminal environment and need fresh panes.</li>
    </ul>
  </section>
</template>
