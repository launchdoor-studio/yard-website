/** The newest feature, linked from the hero badge. Update it with each release that adds something worth showing. */
export const highlight: { text: string; href: string } | null = { text: "Copy text from any screenshot, and numbered steps", href: "/changelog#v1.4.0" };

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
  version: "1.4.0",
  available: true,
  get downloadUrl() { return `https://downloads.tryyard.app/Yard-${this.version}.dmg`; },
  requirements: "macOS 14 or later, on Apple silicon and Intel",
};

/** Shown as the "Last updated" date on the privacy, terms, and refund pages. */
export const legalUpdated = "November 25, 2026";

export type Plan = {
  id: "personal" | "team";
  name: string;
  price: number;
  // Activation limit of this plan's license keys; keep in sync with the Dodo product and with
  // DODO_PRODUCTS in license-server/wrangler.jsonc in the private launchdoor-studio/yard repo.
  macs: number;
  audience: string;
  // Checkout link for this plan. While null, its buy button reads "Coming soon".
  checkoutUrl: string | null;
};

// Dodo Payments, our merchant of record. Checkout returns buyers to /thanks.
const dodoBusinessId = "bus_0NsMxWwvclwbGzFPiIQi7";
const dodoCheckout = (productId: string) =>
  `https://checkout.dodopayments.com/buy/${productId}?quantity=1&redirect_url=${encodeURIComponent("https://tryyard.app/thanks")}`;

export const purchase = {
  currency: "USD",
  refundDays: 14,
  // Yard works fully for this many days before it asks for a license (trialLength in LicenseManager.swift).
  trialDays: 14,
  // The upgrade policy (/upgrades), also stated in the terms, FAQ, and pricing. Purchases made within
  // this many months before a new major version is released get it free; earlier ones get the discount.
  freeUpgradeMonths: 12,
  upgradeDiscount: 50,
  // Percent off the Personal plan, given as a single-use Dodo discount code on request.
  studentDiscount: 30,
  // Dodo's customer portal: buyers sign in with their purchase email to find keys and invoices.
  ordersUrl: `https://customer.dodopayments.com/login/${dodoBusinessId}`,
  plans: [
    { id: "personal", name: "Personal", price: 19, macs: 2, audience: "For you, on your Mac and a spare.", checkoutUrl: dodoCheckout("pdt_0Nsf74aTicHvIFY1yzjJW") },
    { id: "team", name: "Team", price: 39, macs: 5, audience: "For a household or a small team.", checkoutUrl: dodoCheckout("pdt_0Nsf74cYAaBhU3HDUO7Jl") },
  ] as Plan[],
} as const;

export const personalPlan = purchase.plans[0];
export const teamPlan = purchase.plans[1];
/** True once any plan has a live checkout link. */
export const onSale = purchase.plans.some((plan) => plan.checkoutUrl);
