import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function startScroll() {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({
    autoRaf: false,
    syncTouch: false,
    lerp: 0.145,
    stopInertiaOnNavigate: true,
    prevent: (node) => node.tagName === "TEXTAREA",
  });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(tick);

  // Handle only local fragments, before the router can jump to the same target.
  function navigate(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target instanceof Element && event.target.closest("a");
    if (
      !(link instanceof HTMLAnchorElement) ||
      link.target ||
      link.origin !== location.origin ||
      link.pathname !== location.pathname ||
      link.search !== location.search ||
      !link.hash
    )
      return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, "", link.hash);
    if (!target.hasAttribute("tabindex")) {
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
    lenis.resize();
    lenis.scrollTo(target);
  }

  const reset = () => lenis.reset();
  function interrupt(event: KeyboardEvent) {
    if (
      ["Tab", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)
    )
      reset();
  }
  document.addEventListener("click", navigate, true);
  window.addEventListener("popstate", reset);
  window.addEventListener("keydown", interrupt);
  return () => {
    document.removeEventListener("click", navigate, true);
    window.removeEventListener("popstate", reset);
    window.removeEventListener("keydown", interrupt);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}
