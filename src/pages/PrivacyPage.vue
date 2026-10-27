<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { site } from "../data/site";
</script>

<template>
  <LegalPage title="Privacy Policy" lede="Yard is a screenshot tool, so it sees what is on your screen. That is exactly why it was built to keep everything on your Mac.">
    <p>This policy covers the Yard app and this website, both run by {{ site.seller }} ({{ site.owner }}, India).</p>

    <h2>The short version</h2>
    <ul>
      <li>Your screenshots never leave your Mac. {{ site.seller }} cannot see them.</li>
      <li>Yard has no account, no analytics, and no telemetry.</li>
      <li>Yard only contacts the internet to check your license and to look for updates.</li>
      <li>Payments are handled by Lemon Squeezy, not by us.</li>
    </ul>

    <h2>Screenshots and the app</h2>
    <p>Yard asks for macOS Screen Recording permission. It uses that permission only to capture images when you ask it to. Captures, edits, and settings are stored on your Mac, in the folders you choose and in Yard's own app data. Nothing you capture is uploaded, inspected, or shared by Yard.</p>
    <p>Yard does not include analytics, crash-reporting, or advertising SDKs.</p>

    <h2>License activation</h2>
    <p>When you enter a license key, Yard sends it to Lemon Squeezy's license service with a name for this Mac (such as the computer name) so the activation can count toward your plan's Mac limit. Yard may repeat this check from time to time to confirm the license is still valid. No screenshots, file names, or usage data are included.</p>

    <h2>Updates</h2>
    <p>Yard can check for new versions about once a day by downloading a small update feed from this website. It asks before turning on automatic checks, and you can switch them off in Settings. The request includes Yard’s version number, as any download does, but no screenshots, usage data, or system profile.</p>

    <h2>Purchases</h2>
    <p>Yard is sold through <a href="https://www.lemonsqueezy.com" rel="noopener">Lemon Squeezy</a>, which acts as the merchant of record. Lemon Squeezy collects your name, email address, billing details, and payment information to process the order, calculate tax, and send your receipt and license key. Its handling of that data is covered by the <a href="https://www.lemonsqueezy.com/privacy" rel="noopener">Lemon Squeezy Privacy Policy</a>. We receive your name, email address, country, and order details so we can provide support and manage licenses. We never see your full card details.</p>
    <p>We use your email only to deliver your purchase, answer support requests, and send important notices about your license. We do not sell or rent it, and we will not send marketing email without your consent.</p>

    <h2>This website</h2>
    <p>This site has no analytics, tracking pixels, or advertising cookies. It is hosted on Vercel, which keeps standard server logs, such as IP address and browser type, to operate and secure the service. Your light or dark theme choice is saved in your browser's local storage and never sent to us.</p>

    <h2>Your choices</h2>
    <p>You can ask us to access, correct, or delete the purchase information we hold about you by emailing <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>. Some records may need to be kept for tax and accounting reasons. Requests about payment data can also be made to Lemon Squeezy directly.</p>

    <h2>Changes</h2>
    <p>If this policy changes, we will update this page and the date above. If a change affects what Yard sends from your Mac, we will say so in the release notes.</p>

    <h2>Contact</h2>
    <p>Questions about privacy: <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>
  </LegalPage>
</template>
