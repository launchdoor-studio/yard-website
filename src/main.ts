import { createApp, createSSRApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import { initAnalytics, setPageTitle } from "./lib/analytics";
import "./styles.css";

// Title first: GA reads document.title for the page_view it sends as soon as it loads.
setPageTitle(router.resolve(location.pathname));
initAnalytics();
router.beforeResolve((to) => setPageTitle(to));

// Built pages arrive pre-rendered (scripts/prerender.mjs), so the app takes over that HTML instead
// of drawing it again. The dev server serves an empty #app and renders from scratch.
const prerendered = Boolean(document.getElementById("app")?.firstElementChild);
const app = (prerendered ? createSSRApp : createApp)(App).use(router);
void router.isReady().then(() => app.mount("#app"));
