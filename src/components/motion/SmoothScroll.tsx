"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const media = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;
    let active = true;

    async function sync() {
      dispose?.();
      dispose = undefined;
      if (!media.matches) return;
      const { startScroll } = await import("./scroll");
      if (active && media.matches && !dispose) dispose = startScroll();
    }

    sync();
    media.addEventListener("change", sync);
    return () => {
      active = false;
      media.removeEventListener("change", sync);
      dispose?.();
    };
  }, []);
  return null;
}
