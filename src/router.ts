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
    { path: "/changelog", name: "changelog", component: () => import("./pages/ChangelogPage.vue") },
    { path: "/thanks", name: "thanks", component: () => import("./pages/ThanksPage.vue") },
    { path: "/:pathMatch(.*)*", name: "notfound", component: () => import("./pages/NotFoundPage.vue") },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

// The app's router. The prerender (entry-server.ts) makes its own per page.
export const router = createAppRouter(import.meta.env.SSR ? createMemoryHistory() : createWebHistory());
