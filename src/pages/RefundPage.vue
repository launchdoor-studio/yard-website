<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { purchase, site } from "../data/site";
</script>

<template>
  <LegalPage title="Refund Policy" :lede="`If Yard isn't right for you, you can get your money back within ${purchase.refundDays} days of purchase. No questions asked.`">
    <h2>How it works</h2>
    <ul>
      <li>Ask for a refund within <strong>{{ purchase.refundDays }} days</strong> of your purchase date for a full refund.</li>
      <li>You don't need to give a reason, though we're always glad to hear one.</li>
      <li>Refunds go back to the original payment method. Depending on your bank, it usually arrives in 5–10 business days.</li>
    </ul>

    <h2>How to ask</h2>
    <p>Email <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a> from the address you used to buy Yard, and include your order number from the Lemon Squeezy receipt. Refunds are issued through <a href="https://www.lemonsqueezy.com" rel="noopener">Lemon Squeezy</a>, which processed your payment.</p>

    <h2>After a refund</h2>
    <p>Refunding a purchase deactivates its license key on every Mac, so please remove Yard afterwards. You are welcome to buy it again later.</p>

    <h2>After {{ purchase.refundDays }} days</h2>
    <p>We generally don't refund purchases older than {{ purchase.refundDays }} days. If something went wrong, such as a duplicate purchase or Yard not working on your Mac, get in touch anyway and we'll work it out. This policy does not affect any refund rights you have under consumer law where you live.</p>
  </LegalPage>
</template>
