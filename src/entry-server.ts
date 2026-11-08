// Build-time renderer for scripts/prerender.mjs: turns each page into static HTML, so search
// engines and AI crawlers that don't run JavaScript still read the whole page.
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { createMemoryHistory } from "vue-router";
import App from "./App.vue";
import { createAppRouter } from "./router";

export { llmsTxt, pages, structuredData } from "./data/seo";
export { site } from "./data/site";

export async function render(path: string): Promise<string> {
  const router = createAppRouter(createMemoryHistory());
  const app = createSSRApp(App).use(router);
  await router.push(path);
  await router.isReady();
  return renderToString(app);
}
