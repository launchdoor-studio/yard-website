// Sends section_view once per page view for each element marked data-section, in page order, so GA
// can show how far down the page visitors get. A section counts as seen when 40% of it is on
// screen, or, for sections taller than the viewport, when it fills half the screen.
import { onBeforeUnmount, onMounted } from "vue";
import { analyticsEnabled, track } from "./analytics";

export function useSectionTracking() {
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!analyticsEnabled || !("IntersectionObserver" in window)) return;
    const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
    const seen = new Set<string>();
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const name = (entry.target as HTMLElement).dataset.section!;
        const visible = entry.intersectionRatio >= 0.4 || entry.intersectionRect.height >= window.innerHeight * 0.5;
        if (!entry.isIntersecting || !visible || seen.has(name)) continue;
        seen.add(name);
        observer?.unobserve(entry.target);
        track("section_view", { section: name, depth: sections.indexOf(entry.target as HTMLElement) + 1 });
      }
    }, { threshold: Array.from({ length: 11 }, (_, i) => i / 10) });
    sections.forEach((section) => observer!.observe(section));
  });

  onBeforeUnmount(() => observer?.disconnect());
}
