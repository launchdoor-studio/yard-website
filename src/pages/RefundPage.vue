<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { purchase, site } from "../data/site";
</script>

<template>
  <LegalPage title="Refund Policy" :lede="`You can request a refund within ${purchase.refundDays} days of purchase.`">
    <h2>Eligibility</h2>
    <p>Refund requests made within {{ purchase.refundDays }} days of the purchase date are eligible for a full refund. Requests after that are at our discretion.</p>

    <h2>How to request</h2>
    <p>Email <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a> with your order number from your receipt. Approved refunds are issued through <a href="https://dodopayments.com" rel="noopener">Dodo Payments</a>, our merchant of record, to the original payment method. Processing times depend on your payment provider.</p>

    <h2>After a refund</h2>
    <p>The license for a refunded purchase is deactivated.</p>

    <h2>Your rights</h2>
    <p>This policy does not affect any rights you have under applicable consumer law.</p>
  </LegalPage>
</template>
