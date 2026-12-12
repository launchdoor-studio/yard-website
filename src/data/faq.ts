// The pricing FAQ. Also published as FAQPage structured data and in /llms.txt (scripts/prerender.mjs).
import { personalPlan, purchase, site, teamPlan } from "./site";

// Answers restate the terms and refund pages; keep them in sync.
export const faqs = [
  { q: "Is this a subscription?", a: "No. You pay once and keep the version you bought for good. There is nothing to renew." },
  { q: "Which plan do I need?", a: `Personal covers one person on up to ${personalPlan.macs} Macs. Team covers a household or small team on up to ${teamPlan.macs} Macs.` },
  { q: "What happens when 2.0 comes out?", a: `Every 1.x update stays free. If you bought within ${purchase.freeUpgradeMonths} months before 2.0 is released, 2.0 is free too. If you bought earlier, you can upgrade for ${purchase.upgradeDiscount}% off. You never have to upgrade: your license doesn't expire. Examples at ${site.url.replace("https://", "")}/upgrades.` },
  { q: "How do I move Yard to a new Mac?", a: `Deactivate it on the old Mac to free up a slot, or email ${site.contactEmail} for help.` },
  { q: "Is there a free trial?", a: `Yes. Download Yard and every feature works for ${purchase.trialDays} days, with no account or card. After that, buy a license to keep capturing. Every purchase also comes with a ${purchase.refundDays}-day money-back guarantee.` },
  { q: "How does the student discount work?", a: `Email ${site.contactEmail} from your school or university address and we'll send a code for ${purchase.studentDiscount}% off Personal.` },
  { q: "Where are my license key and invoice?", a: "Both arrive by email from Dodo Payments, our checkout provider, right after checkout. You can find them again any time in your order history: sign in there with the email you bought with." },
  { q: "Does Yard work on Windows or older macOS?", a: "No. Yard is built for macOS 14 or later, on Apple silicon and Intel Macs." },
];
