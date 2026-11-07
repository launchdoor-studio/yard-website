// Links like /#pricing in the header and footer. As plain links they reload the whole page
// whenever the current URL has a query string (every UTM link does), which costs the visitor a
// reload and counts an extra page view. This keeps them as real links (so cmd-click and "open in
// new tab" still work) but handles an ordinary click in the app: scroll in place on the home page,
// or route there from any other page.
import { router } from "../router";

export function jumpHome(event: MouseEvent, hash: string) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (router.currentRoute.value.path === "/") {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  } else {
    void router.push({ path: "/", hash });
  }
}
