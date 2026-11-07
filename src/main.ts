import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import { initAnalytics, pageView } from "./lib/analytics";
import "./styles.css";

initAnalytics();
router.afterEach((to) => pageView(to));

createApp(App).use(router).mount("#app");
