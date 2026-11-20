<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { purchase, site } from "../data/site";

const months = purchase.freeUpgradeMonths;
const discount = purchase.upgradeDiscount;

// Worked examples against a made-up 2.0 date. No date for 2.0 has been set.
const examples = [
  { bought: "January 15, 2028", gap: "4½ months before", result: "Free" },
  { bought: "July 1, 2027", gap: "11 months before", result: "Free" },
  { bought: "March 1, 2027", gap: "15 months before", result: `${discount}% off` },
];
</script>

<template>
  <LegalPage title="Updates & Upgrades" lede="What your Yard license includes now, and what happens when a new major version comes out.">
    <h2>The short version</h2>
    <ul>
      <li><strong>Every update to the version you bought is free.</strong> Buy Yard 1.x and you get every 1.x release (1.2, 1.3, 1.9, and so on) at no extra cost.</li>
      <li><strong>Bought within {{ months }} months before a new major version comes out?</strong> That new version is free too.</li>
      <li><strong>Bought earlier than that?</strong> You can upgrade for {{ discount }}% off.</li>
      <li><strong>You never have to upgrade.</strong> Your license for the version you bought doesn't expire, and there's nothing to renew.</li>
    </ul>

    <h2>Examples</h2>
    <p>Suppose Yard 2.0 is released on June 1, 2028. (That date is only for illustration; no date for 2.0 has been set.)</p>
    <div class="legal-table" role="table" aria-label="Upgrade examples">
      <div role="row" class="legal-table-head"><span role="columnheader">You bought Yard 1.x on</span><span role="columnheader">That's</span><span role="columnheader">Yard 2.0 for you</span></div>
      <div v-for="row in examples" :key="row.bought" role="row"><span role="cell">{{ row.bought }}</span><span role="cell">{{ row.gap }}</span><span role="cell"><strong>{{ row.result }}</strong></span></div>
    </div>
    <p>In every case you keep every 1.x update, whether you upgrade or not.</p>

    <h2>The details</h2>
    <ul>
      <li><strong>Major version</strong> means a change in the first number, such as 1.x to 2.0. Updates within a major version, such as 1.2 to 1.3, are always included.</li>
      <li>The {{ months }} months run from the purchase date on your receipt to the day the new major version is first offered for sale on {{ site.url.replace("https://", "") }}.</li>
      <li>The {{ discount }}% discount is off the price of your plan (Personal or Team) at the time you upgrade, and is open to owners of any earlier major version.</li>
      <li>An upgrade keeps your plan and its Mac limit. Each license can be upgraded once per major version.</li>
      <li>Purchases that were refunded or charged back don't qualify.</li>
      <li>This policy applies to every Yard purchase, including those made before it was published.</li>
      <li>Instructions for claiming an upgrade will be published with each new major version.</li>
    </ul>

    <h2>Good to know</h2>
    <ul>
      <li>We decide whether and when to release updates and new major versions. This policy doesn't promise any particular feature or release.</li>
      <li>Older versions of Yard may stop working on future versions of macOS, which are outside our control.</li>
      <li>This policy is part of the <RouterLink to="/terms">Terms of Sale &amp; License</RouterLink>.</li>
    </ul>

    <h2>Questions</h2>
    <p>Email <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>
  </LegalPage>
</template>
