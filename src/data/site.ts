/** The newest feature, linked from the hero badge. Update it with each release that adds something worth showing. */
export const highlight: { text: string; href: string } | null = { text: "Redact, blur, and pixelate are here", href: "/changelog#v1.2.0" };

export const site = {
  name: "Yard",
  tagline: "Screenshots, the Mac way.",
  description:
    "A fast, private screenshot tool built from the ground up for macOS. Capture, annotate, and share without subscriptions or cloud uploads.",
  url: "https://tryyard.app",
  studio: { name: "MaskedSyntax", url: "https://maskedsyntax.com" },
  // The business that sells Yard, as named in the legal pages.
  seller: "MaskedSyntax",
  contactEmail: "hello@maskedsyntax.com",
} as const;

/**
 * The current release. Keep `version` in step with MARKETING_VERSION in macos/project.yml, and set
 * `available` to true only after scripts/release-macos.sh has uploaded the DMG, so the site never
 * links to a missing file.
 */
export const release = {
  version: "1.2.0",
  available: true,
  get downloadUrl() { return `https://downloads.tryyard.app/Yard-${this.version}.dmg`; },
  requirements: "macOS 14 or later, on Apple silicon and Intel",
};

/** Shown as the "Last updated" date on the privacy, terms, and refund pages. */
export const legalUpdated = "November 19, 2026";

export type Plan = {
  id: "personal" | "team";
  name: string;
  price: number;
  // Lemon Squeezy activation limit for this variant's license keys; keep in sync with the store.
  macs: number;
  audience: string;
  // Lemon Squeezy checkout link for this variant. While null, its buy button reads "Coming soon".
  checkoutUrl: string | null;
};

export const purchase = {
  currency: "USD",
  refundDays: 14,
  // The upgrade policy (/upgrades), also stated in the terms, FAQ, and pricing. Purchases made within
  // this many months before a new major version is released get it free; earlier ones get the discount.
  freeUpgradeMonths: 12,
  upgradeDiscount: 50,
  // Percent off the Personal plan, given as a Lemon Squeezy discount code on request.
  studentDiscount: 30,
  // Lemon Squeezy's buyer portal, where customers find license keys, receipts, and invoices.
  ordersUrl: "https://app.lemonsqueezy.com/my-orders",
  plans: [
    { id: "personal", name: "Personal", price: 19, macs: 2, audience: "For you, on your Mac and a spare.", checkoutUrl: "https://maskedsyntax.lemonsqueezy.com/checkout/buy/8bf4d1d7-33e9-4523-9bce-17378fe9ca1d?enabled=2336415" },
    { id: "team", name: "Team", price: 39, macs: 5, audience: "For a household or a small team.", checkoutUrl: "https://maskedsyntax.lemonsqueezy.com/checkout/buy/8bf4d1d7-33e9-4523-9bce-17378fe9ca1d?enabled=2336416" },
  ] as Plan[],
} as const;

export const personalPlan = purchase.plans[0];
export const teamPlan = purchase.plans[1];
/** True once any plan has a live checkout link. */
export const onSale = purchase.plans.some((plan) => plan.checkoutUrl);
