import { createApp, h, nextTick, ref } from "vue";
import SocialReel from "./components/social/SocialReel.vue";
import { DURATION } from "./components/social/timeline";
import "./styles.css";

const params = new URLSearchParams(location.search);
const format = params.get("format") === "wide" ? "wide" : "tall";
const t = ref(Number(params.get("t") ?? 0));
createApp({ render: () => h(SocialReel, { t: t.value, format }) }).mount("#reel");

declare global {
  interface Window { seekReel: (seconds: number) => Promise<void> }
}
window.seekReel = async (seconds) => { t.value = seconds; await nextTick(); };

if (!params.has("t")) {
  const start = performance.now();
  const tick = () => { t.value = ((performance.now() - start) / 1000) % DURATION; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
