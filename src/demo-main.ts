import { createApp, h, nextTick, ref } from "vue";
import DemoReel from "./components/mock/DemoReel.vue";
import "./styles.css";

// ?t=4.5 freezes one frame; with no parameter the reel plays in a loop.
const t = ref(Number(new URLSearchParams(location.search).get("t") ?? 0));
createApp({ render: () => h(DemoReel, { t: t.value }) }).mount("#reel");

declare global {
  interface Window { seekReel: (seconds: number) => Promise<void> }
}
window.seekReel = async (seconds) => { t.value = seconds; await nextTick(); };

if (!new URLSearchParams(location.search).has("t")) {
  const start = performance.now();
  const tick = () => { t.value = ((performance.now() - start) / 1000) % 12; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
