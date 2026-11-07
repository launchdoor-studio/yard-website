import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import { initAnalytics, setPageTitle } from "./lib/analytics";
import "./styles.css";

// Title first: GA reads document.title for the page_view it sends as soon as it loads.
setPageTitle(router.resolve(location.pathname));
initAnalytics();
router.beforeResolve((to) => setPageTitle(to));

createApp(App).use(router).mount("#app");
