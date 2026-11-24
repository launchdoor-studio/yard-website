<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
import { site } from "../data/site";
</script>

<template>
  <LegalPage title="Privacy Policy" lede="Yard is a screenshot tool, so it sees what is on your screen. It is designed to keep what you capture on your Mac.">
    <p>This policy covers the Yard app and this website, provided by {{ site.seller }} ("we").</p>

    <h2>Screenshots and the app</h2>
    <p>Yard uses macOS Screen Recording permission to capture images when you ask it to. Your captures, edits, and settings are stored locally on your Mac. Yard does not upload your captures to us, and it does not include analytics or advertising tools.</p>
    <p>So you can bring a capture back, Yard keeps recent captures on your Mac for up to a day, then deletes them. Editing a capture, for example redacting part of it, changes the copy you copy or save; the original capture stays in that local history until it is deleted. You can delete captures from Recent Captures at any time.</p>

    <h2>Information Yard sends</h2>
    <p>Yard connects to the internet only for the following:</p>
    <ul>
      <li><strong>License activation and validation.</strong> Your license key, your Mac's name, and an activation identifier are sent to Yard's license server, which checks them with our payment provider to activate and periodically confirm your license.</li>
      <li><strong>Update checks.</strong> If enabled, Yard checks for new versions. These requests include standard technical information such as the app version. You can turn update checks off in Settings.</li>
    </ul>

    <h2>Purchases</h2>
    <p>Purchases are processed by <a href="https://dodopayments.com" rel="noopener">Dodo Payments</a>, our reseller and merchant of record, under the <a href="https://dodopayments.com/legal/privacy-policy" rel="noopener">Dodo Payments Privacy Policy</a>. We receive order information such as your name, email address, country, and purchase details, which we use to provide licenses, support, and notices about your purchase. We do not receive your full payment card details, and we do not sell your personal information.</p>

    <h2>This website and downloads</h2>
    <p>This website uses an analytics service to understand how visitors find and use it, for example which pages are viewed, which buttons are clicked, and whether a visit leads to a download or a purchase. The service may set cookies and collects technical information such as your browser, device, approximate location, and the page that referred you.</p>
    <p>Where the law requires your consent, analytics cookies are set only if you accept them. If you decline, the site may still send limited measurements without cookies. You can change your choice at any time with "Cookie settings" at the bottom of any page. We do not use this website for advertising.</p>
    <p>We count requests to download the app and its updates, including technical information such as the file requested, approximate location, and whether the request came from a browser or from the app's update check.</p>
    <p>Like most websites, this website, its downloads, and Yard's license server are served by hosting providers that may process technical data, such as IP addresses and browser information, to deliver and secure the service.</p>

    <h2>Service providers</h2>
    <p>We use third-party providers for payments and licensing, website hosting, file delivery, and website analytics. They process information only as needed to provide those services.</p>

    <h2>How long we keep information</h2>
    <p>We keep order and license records for as long as your license is in use and as long as required by law, for example for tax purposes. We keep support emails for as long as needed to help you.</p>

    <h2>Where information is processed</h2>
    <p>Our service providers may process information in countries other than yours. Where the law requires it, they do so with appropriate safeguards.</p>

    <h2>Security</h2>
    <p>We use reasonable measures to protect the information we hold, but no method of transmission or storage is completely secure. To report a security issue, email <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>

    <h2>Children</h2>
    <p>Yard and this website are not directed to children under 13, and we do not knowingly collect their personal information.</p>

    <h2>Your rights</h2>
    <p>Depending on where you live, you may have the right to access, correct, or delete personal information we hold about you. Contact us at <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>. We may retain some records where required by law, such as for tax purposes.</p>

    <h2>Changes</h2>
    <p>We may update this policy from time to time. The date at the top of this page shows when it last changed.</p>

    <h2>Contact</h2>
    <p>Questions about privacy: <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.</p>
  </LegalPage>
</template>
