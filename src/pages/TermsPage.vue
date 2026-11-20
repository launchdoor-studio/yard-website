<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { personalPlan, purchase, site, teamPlan } from "../data/site";
</script>

<template>
  <LegalPage title="Terms of Sale & License" :lede="`These terms cover buying and using Yard, provided by ${site.seller}, the name Yard's independent developer works under. By purchasing or installing Yard, you agree to them.`">
    <h2>Buying Yard</h2>
    <p>Yard is sold as a one-time purchase: Personal for ${{ personalPlan.price }} {{ purchase.currency }} or Team for ${{ teamPlan.price }} {{ purchase.currency }}, plus any applicable tax. Orders are processed by <a href="https://www.lemonsqueezy.com" rel="noopener">Lemon Squeezy</a>, our reseller and merchant of record, and are also subject to the <a href="https://www.lemonsqueezy.com/buyer-terms" rel="noopener">Lemon Squeezy Buyer Terms</a>. Prices and promotional discounts may change at any time.</p>

    <h2>Your license</h2>
    <p>A purchase gives you a non-exclusive, non-transferable license to use Yard:</p>
    <ul>
      <li><strong>Personal:</strong> one person, on up to {{ personalPlan.macs }} Macs at a time.</li>
      <li><strong>Team:</strong> one household or organization, on up to {{ teamPlan.macs }} Macs at a time in total.</li>
      <li>You may use Yard for personal and commercial work.</li>
    </ul>

    <h2>Updates and upgrades</h2>
    <p>Your license includes every update to the major version you bought (for example, every 1.x release). New major versions are covered by our <RouterLink to="/upgrades">Updates &amp; Upgrades policy</RouterLink>, which is part of these terms: if you bought within {{ purchase.freeUpgradeMonths }} months before a new major version is released, you get it at no charge; otherwise you can upgrade at {{ purchase.upgradeDiscount }}% off. Your license for the version you bought does not expire. We decide whether and when to release updates and new versions.</p>

    <h2>Activation</h2>
    <p>Activating a license key needs an internet connection. Your license key is personal to your plan; keep it private.</p>

    <h2>What you may not do</h2>
    <ul>
      <li>Share your license key beyond your plan, or exceed its Mac limit.</li>
      <li>Resell, rent, sublicense, or redistribute Yard or your license key.</li>
      <li>Remove or bypass licensing checks.</li>
      <li>Reverse engineer, decompile, or modify Yard, except where the law allows it despite this restriction.</li>
    </ul>

    <h2>Ownership</h2>
    <p>Yard, including its code, design, and name, belongs to {{ site.seller }}. You own what you capture and create with Yard.</p>

    <h2>Third-party software</h2>
    <p>Yard includes open-source software, which is licensed under its own terms. Those notices are included in the app, under About Yard.</p>

    <h2>Refunds</h2>
    <p>See the <RouterLink to="/refunds">Refund Policy</RouterLink>. A refunded purchase's license is deactivated.</p>

    <h2>Termination</h2>
    <p>Your license ends automatically if you breach these terms, or if your purchase is refunded or charged back. When it ends, you must stop using Yard.</p>

    <h2>Disclaimer</h2>
    <p>Yard is provided "as is" and "as available". To the extent the law allows, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.</p>

    <h2>Limitation of liability</h2>
    <p>To the extent the law allows, {{ site.seller }} is not liable for any indirect, incidental, special, or consequential damages, or for lost data or profits, arising from your use of Yard. Our total liability is limited to the amount you paid for Yard. Nothing in these terms limits rights you have under consumer law that cannot be waived.</p>

    <h2>Governing law</h2>
    <p>These terms are governed by the laws of India, without affecting mandatory consumer protections where you live.</p>

    <h2>Changes</h2>
    <p>We may update these terms. The version in effect when you buy applies to that purchase, except that changes in your favor, such as a more generous upgrade policy, apply to you as well.</p>

    <h2>General</h2>
    <p>These terms, together with the policies they link to, are the whole agreement between you and {{ site.seller }} about Yard. If any part is found unenforceable, the rest still applies. Not enforcing a part of these terms is not a waiver of it.</p>

    <h2>Contact</h2>
    <p>Questions about these terms: <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>
  </LegalPage>
</template>
