<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { personalPlan, purchase, site, teamPlan } from "../data/site";
</script>

<template>
  <LegalPage title="Terms of Sale & License" :lede="`These terms cover buying Yard and using it. By purchasing or installing Yard, you agree to them. Yard is made and sold by ${site.seller}, operated by ${site.owner} in India.`">
    <h2>Buying Yard</h2>
    <p>Yard is sold as a one-time purchase, plus any applicable tax: Personal for ${{ personalPlan.price }} {{ purchase.currency }} or Team for ${{ teamPlan.price }} {{ purchase.currency }}. Orders are processed by <a href="https://www.lemonsqueezy.com" rel="noopener">Lemon Squeezy</a>, our reseller and merchant of record, which handles payment, tax, invoices, and receipts. Your purchase is also subject to the <a href="https://www.lemonsqueezy.com/buyer-terms" rel="noopener">Lemon Squeezy Buyer Terms</a>.</p>
    <p>Students and teachers can get {{ purchase.studentDiscount }}% off Personal with a discount code we send on request from a school or university email address.</p>

    <h2>Your license</h2>
    <p>A purchase gives you a non-exclusive, non-transferable license to use Yard. Which Macs it covers depends on the plan you bought:</p>
    <ul>
      <li><strong>Personal:</strong> one person, on up to {{ personalPlan.macs }} Macs at a time.</li>
      <li><strong>Team:</strong> the members of one household or one organization, on up to {{ teamPlan.macs }} Macs at a time in total.</li>
      <li>Each Mac you activate with your license key uses one activation. To move Yard to a new Mac, deactivate it on an old one first, or contact us and we will reset your activations.</li>
      <li>Sharing your key outside your household or organization, or going beyond your plan's Mac limit, is not allowed.</li>
      <li>You may use Yard for personal and commercial work.</li>
    </ul>

    <h2>Updates</h2>
    <p>Your license includes every update within the major version you bought. For example, a 1.x license receives all 1.x releases at no extra cost. A future major version, such as 2.0, may be a paid upgrade, and we may offer existing customers a discount. Your current version keeps working whether or not you upgrade.</p>

    <h2>What you may not do</h2>
    <ul>
      <li>Resell, rent, sublicense, or redistribute Yard or your license key.</li>
      <li>Remove or bypass licensing checks.</li>
      <li>Reverse engineer, decompile, or modify Yard, except where the law allows it despite this restriction.</li>
    </ul>

    <h2>Ownership</h2>
    <p>Yard and its code, design, and name belong to {{ site.seller }}. You own everything you capture and create with Yard.</p>

    <h2>Refunds</h2>
    <p>Purchases can be refunded within {{ purchase.refundDays }} days. See the <RouterLink to="/refunds">Refund Policy</RouterLink>. A refunded license key is deactivated.</p>

    <h2>Ending the license</h2>
    <p>The license lasts indefinitely unless it ends. It ends automatically if you break these terms, or if your purchase is refunded or charged back. When it ends, you must stop using Yard and delete it.</p>

    <h2>Disclaimer</h2>
    <p>Yard is provided “as is”. We work hard to make it reliable, but we do not promise it will be error-free or always available, or that it will meet every need. To the extent the law allows, we disclaim all implied warranties, including merchantability and fitness for a particular purpose.</p>

    <h2>Limitation of liability</h2>
    <p>To the extent the law allows, {{ site.seller }} is not liable for indirect, incidental, or consequential damages, or for lost data or profits, arising from your use of Yard. Our total liability is limited to the amount you paid for Yard. Nothing in these terms limits rights that consumer law gives you and that cannot be waived.</p>

    <h2>Governing law</h2>
    <p>These terms are governed by the laws of India. Any dispute will be handled by the courts of India, unless the consumer law where you live gives you the right to bring a claim in your local courts.</p>

    <h2>Changes</h2>
    <p>We may update these terms. Changes apply to purchases made after the date above and will never take away a license you have already bought.</p>

    <h2>Contact</h2>
    <p>Questions about these terms: <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>
  </LegalPage>
</template>
