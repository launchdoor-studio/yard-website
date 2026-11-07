<script setup lang="ts">
import { personalPlan, purchase, site, teamPlan } from "../data/site";
import { trackCheckout, trackCta } from "../lib/analytics";

const included = [
  "Every 1.x update, free",
  "Area, window, and display capture",
  "Floating preview and editor",
  "No account, works fully offline",
];

const studentPrice = (personalPlan.price * (100 - purchase.studentDiscount)) / 100;

// Rows describe only what ships today. Built-in behaviour follows Apple's guide
// (support.apple.com/102646); it gives no fixed thumbnail time, only "briefly".
const comparison = [
  { feature: "Area, window, and display capture", yard: true, mac: true },
  { feature: "Crop, arrows, boxes, and text", yard: true, mac: true },
  { feature: "Every display in one image", yard: true, mac: "One file per display" },
  { feature: "Different action for each shortcut", yard: "Preview, copy, or save", mac: "One save location; hold ⌃ to copy" },
  { feature: "Preview stays on screen", yard: "5, 10, 30 s, or until closed", mac: "A few seconds" },
  { feature: "PNG or JPEG, chosen in Settings", yard: true, mac: "Terminal command" },
  { feature: "Price", yard: `$${personalPlan.price}, once`, mac: "Included with macOS" },
];

// Answers restate the terms and refund pages; keep them in sync.
const faqs = [
  { q: "Is this a subscription?", a: "No. You pay once and keep the version you bought for good. There is nothing to renew." },
  { q: "Which plan do I need?", a: `Personal covers one person on up to ${personalPlan.macs} Macs. Team covers a household or small team on up to ${teamPlan.macs} Macs.` },
  { q: "What happens when 2.0 comes out?", a: "All 1.x updates are free. A future major version may be a paid upgrade, and your current version keeps working either way." },
  { q: "How do I move Yard to a new Mac?", a: `Deactivate it on the old Mac to free up a slot, or email ${site.contactEmail} and we'll reset your activations.` },
  { q: "Is there a free trial?", a: `No, but every purchase comes with a ${purchase.refundDays}-day money-back guarantee. Try it properly, and if it isn't for you, ask for a refund.` },
  { q: "How does the student discount work?", a: `Email ${site.contactEmail} from your school or university address and we'll send a code for ${purchase.studentDiscount}% off Personal.` },
  { q: "Where are my license key and invoice?", a: "Both arrive by email from Lemon Squeezy right after checkout. You can find them again any time in your Lemon Squeezy orders page." },
  { q: "Does Yard work on Windows or older macOS?", a: "No. Yard is built for macOS 14 or later, on Apple silicon and Intel Macs." },
];
</script>

<template>
  <section id="pricing" class="section page-width pricing-section" data-section="pricing">
    <div class="pricing-heading"><p class="eyebrow">Pricing</p><h2>Buy it once.<br />Keep it forever.</h2><p>No subscription and no yearly renewal. Every 1.x update is included, however long 1.x lasts.</p></div>

    <div class="plan-grid">
      <article v-for="plan in purchase.plans" :key="plan.id" :class="['plan-card', { 'plan-card-team': plan.id === 'team' }]">
        <header><h3>{{ plan.name }}</h3><span class="plan-macs">Up to {{ plan.macs }} Macs</span></header>
        <p class="plan-audience">{{ plan.audience }}</p>
        <div class="price-figure"><strong>${{ plan.price }}</strong><span>{{ purchase.currency }}<br />one time</span></div>
        <p class="plan-per-mac">${{ (plan.price / plan.macs).toFixed(2) }} per Mac</p>
        <a v-if="plan.checkoutUrl" class="button button-primary pricing-cta" :href="plan.checkoutUrl" @click="trackCheckout(plan, 'pricing')">Buy {{ plan.name }}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg></a>
        <span v-else class="button pricing-cta pricing-cta-soon" aria-disabled="true"><span class="status-dot" aria-hidden="true"></span>Coming soon</span>
        <ul><li v-for="item in included" :key="item"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg>{{ item }}</li></ul>
      </article>
    </div>

    <div class="pricing-assurance">
      <span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 16 5v4.2c0 3.7-2.5 6.7-6 8.3-3.5-1.6-6-4.6-6-8.3V5l6-2.5Z" /><path d="m7.5 10 1.6 1.6 3.6-3.7" /></svg>{{ purchase.refundDays }}-day money-back guarantee</span>
      <small>Prices in {{ purchase.currency }}. Taxes may apply. Requires macOS 14 or later. Secure checkout by Lemon Squeezy.</small>
    </div>

    <div class="student-strip">
      <div><strong>Student or teacher?</strong><span>Get {{ purchase.studentDiscount }}% off Personal (${{ studentPrice.toFixed(2) }}). Email us from your school address for a code.</span></div>
      <a class="button student-button" :href="`mailto:${site.contactEmail}?subject=Yard%20student%20discount`" @click="trackCta('student_code', 'pricing')">Request a code</a>
    </div>

    <div class="compare" data-section="compare">
      <h3>Yard and the built-in Screenshot tool</h3>
      <p>macOS already does the basics well. Here is what Yard adds today.</p>
      <div class="compare-table" role="table" aria-label="Yard compared with the macOS Screenshot tool">
        <div class="compare-row compare-head" role="row"><span role="columnheader"></span><span role="columnheader">Yard</span><span role="columnheader">macOS Screenshot</span></div>
        <div v-for="row in comparison" :key="row.feature" class="compare-row" role="row">
          <span role="rowheader">{{ row.feature }}</span>
          <span v-for="(value, i) in [row.yard, row.mac]" :key="i" role="cell" :class="{ 'is-yard': i === 0 }">
            <svg v-if="value === true" viewBox="0 0 20 20" aria-label="Yes"><path d="m4.5 10 3.2 3.2 7.8-7.7" /></svg>
            <template v-else>{{ value }}</template>
          </span>
        </div>
      </div>
    </div>

    <div class="faq" data-section="faq">
      <h3>Questions</h3>
      <dl class="faq-grid"><div v-for="item in faqs" :key="item.q"><dt>{{ item.q }}</dt><dd>{{ item.a }}</dd></div></dl>
      <p class="faq-more">Lost your key? Find it in your <a :href="purchase.ordersUrl" rel="noopener" @click="trackCta('orders', 'faq')">Lemon Squeezy orders</a>. Anything else: <a :href="`mailto:${site.contactEmail}`" @click="trackCta('contact_email', 'faq')">{{ site.contactEmail }}</a>.</p>
    </div>
  </section>
</template>
