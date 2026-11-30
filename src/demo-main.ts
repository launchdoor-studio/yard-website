import { createApp, h, nextTick, ref } from "vue";
import DemoReel from "./components/mock/DemoReel.vue";
import "./styles.css";

/** The reel's length; keep in step with DemoReel.vue and scripts/record-demo.mjs. */
const DEMO_SECONDS = 15;

// ?t=4.5 freezes one frame; with no parameter the reel plays in a loop.
const t = ref(Number(new URLSearchParams(location.search).get("t") ?? 0));
createApp({ render: () => h(DemoReel, { t: t.value }) }).mount("#reel");

declare global {
  interface Window { seekReel: (seconds: number) => Promise<void> }
}
window.seekReel = async (seconds) => { t.value = seconds; await nextTick(); };

if (!new URLSearchParams(location.search).has("t")) {
  const start = performance.now();
  const tick = () => { t.value = ((performance.now() - start) / 1000) % DEMO_SECONDS; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
