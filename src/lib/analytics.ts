// Google Analytics 4 for tryyard.app, with Consent Mode v2.
//
// Loads only when VITE_GA_ID is set, and only in production builds (or any build with
// VITE_GA_DEBUG=1, which also routes events to GA's DebugView). Every export is a no-op when GA
// isn't loaded, so analytics can never break the site. Event names and parameters are documented
// in marketing/ANALYTICS.md; keep the two in step.
import { ref } from "vue";
import { release, type Plan, purchase } from "../data/site";

type Params = Record<string, unknown>;
declare global {
  interface Window { dataLayer: unknown[] }
}

const id = import.meta.env.VITE_GA_ID as string | undefined;
const debug = import.meta.env.VITE_GA_DEBUG === "1";
export const analyticsEnabled = Boolean(id) && (import.meta.env.PROD || debug);

/** Countries where analytics cookies wait for consent: the EEA, the UK, and Switzerland. */
export const CONSENT_COUNTRIES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

const CONSENT_KEY = "yard-consent";
const CHECKOUT_KEY = "yard-checkout";

/** Whether the consent bar is showing. The footer's "Cookie settings" link sets it. */
export const consentBarOpen = ref(false);

let ready = false;

// gtag's queue expects the `arguments` object itself, not an array.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function storage(kind: "local" | "session"): Storage | null {
  try { return kind === "local" ? window.localStorage : window.sessionStorage; } catch { return null; }
}

export function storedConsent(): "granted" | "denied" | null {
  const value = storage("local")?.getItem(CONSENT_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function initAnalytics() {
  if (!analyticsEnabled || ready) return;
  window.dataLayer = window.dataLayer || [];
  // No ads, ever. Analytics cookies wait for consent in CONSENT_COUNTRIES and are on elsewhere;
  // until then GA receives cookieless pings it can model.
  const ads = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  gtag("consent", "default", { ...ads, analytics_storage: "denied", region: CONSENT_COUNTRIES, wait_for_update: 500 });
  gtag("consent", "default", { ...ads, analytics_storage: "granted" });
  const stored = storedConsent();
  if (stored) gtag("consent", "update", { analytics_storage: stored });
  gtag("set", "url_passthrough", true);
  gtag("js", new Date());
  // GA sends page_view itself: on load, and on each route change via the stream's "page changes
  // based on browser history events" setting. (send_page_view: false is ignored by current GA
  // properties, so sending our own as well would count every page twice.)
  gtag("config", id, debug ? { debug_mode: true } : {});

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id!)}`;
  document.head.appendChild(script);
  ready = true;
}

export function setConsent(granted: boolean) {
  const value = granted ? "granted" : "denied";
  storage("local")?.setItem(CONSENT_KEY, value);
  consentBarOpen.value = false;
  if (ready) gtag("consent", "update", { analytics_storage: value });
}

export function track(name: string, params: Params = {}) {
  if (!ready) return;
  gtag("event", name, params);
}

const pageTitles: Record<string, string> = { support: "Support", changelog: "What's New", privacy: "Privacy Policy", terms: "Terms", refunds: "Refunds", thanks: "Thanks" };
const homeTitle = document.title;

/**
 * Gives each route its own document title, which GA reports as the page title. Call it before the
 * URL changes (router.beforeResolve), so GA's history-change page_view picks up the new title.
 */
export function setPageTitle(to: { name?: unknown }) {
  const title = pageTitles[String(to.name)];
  document.title = title ? `Yard: ${title}` : homeTitle;
}

// ── Typed helpers for the events the funnel depends on ──────────────────────────────────────

export function trackDownload(where: string) {
  track("file_download", {
    file_extension: "dmg",
    file_name: `Yard-${release.version}.dmg`,
    link_url: release.downloadUrl,
    version: release.version,
    location: where,
    transport_type: "beacon",
  });
}

const item = (plan: Plan) => ({ item_id: plan.id, item_name: `Yard ${plan.name}`, price: plan.price, quantity: 1 });

/** Fires begin_checkout and remembers the plan, so /thanks can report the purchase it leads to. */
export function trackCheckout(plan: Plan, where: string) {
  storage("session")?.setItem(CHECKOUT_KEY, JSON.stringify({ plan: plan.id, ts: Date.now() }));
  track("begin_checkout", { currency: purchase.currency, value: plan.price, items: [item(plan)], location: where, transport_type: "beacon" });
}

/**
 * Called on /thanks. Sends one purchase per checkout started in this tab within the last day, then
 * forgets it, so a reload doesn't count the sale twice. A visit without a recorded checkout (another
 * device, a bookmark) sends thanks_view instead, so it never inflates purchases.
 */
export function trackPurchase() {
  const session = storage("session");
  const raw = session?.getItem(CHECKOUT_KEY);
  session?.removeItem(CHECKOUT_KEY);
  let started: { plan?: string; ts?: number } | null = null;
  try { started = raw ? JSON.parse(raw) : null; } catch { started = null; }
  const plan = purchase.plans.find((p) => p.id === started?.plan);
  if (!plan || !started?.ts || Date.now() - started.ts > 24 * 3600 * 1000) {
    track("thanks_view");
    return;
  }
  track("purchase", { transaction_id: crypto.randomUUID(), currency: purchase.currency, value: plan.price, items: [item(plan)] });
}

export function trackCta(cta: string, where: string, extra: Params = {}) {
  track("cta_click", { cta, location: where, ...extra });
}
