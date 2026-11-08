import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/support", name: "support", component: () => import("./pages/SupportPage.vue") },
    { path: "/privacy", name: "privacy", component: () => import("./pages/PrivacyPage.vue") },
    { path: "/terms", name: "terms", component: () => import("./pages/TermsPage.vue") },
    { path: "/refunds", name: "refunds", component: () => import("./pages/RefundPage.vue") },
    { path: "/changelog", name: "changelog", component: () => import("./pages/ChangelogPage.vue") },
    { path: "/thanks", name: "thanks", component: () => import("./pages/ThanksPage.vue") },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});
