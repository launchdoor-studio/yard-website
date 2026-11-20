import { createMemoryHistory, createRouter, createWebHistory, type RouterHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";

export const createAppRouter = (history: RouterHistory) => createRouter({
  history,
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/support", name: "support", component: () => import("./pages/SupportPage.vue") },
    { path: "/privacy", name: "privacy", component: () => import("./pages/PrivacyPage.vue") },
    { path: "/terms", name: "terms", component: () => import("./pages/TermsPage.vue") },
    { path: "/refunds", name: "refunds", component: () => import("./pages/RefundPage.vue") },
    { path: "/upgrades", name: "upgrades", component: () => import("./pages/UpgradesPage.vue") },
    { path: "/changelog", name: "changelog", component: () => import("./pages/ChangelogPage.vue") },
    { path: "/thanks", name: "thanks", component: () => import("./pages/ThanksPage.vue") },
    { path: "/:pathMatch(.*)*", name: "notfound", component: () => import("./pages/NotFoundPage.vue") },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved;
    // By id, since release anchors like #v1.1.0 aren't valid CSS selectors.
    if (to.hash) {
      const el = document.getElementById(decodeURIComponent(to.hash.slice(1)));
      return el ? { el, behavior: "smooth" } : { top: 0 };
    }
    return { top: 0 };
  },
});

// The app's router. The prerender (entry-server.ts) makes its own per page.
export const router = createAppRouter(import.meta.env.SSR ? createMemoryHistory() : createWebHistory());
