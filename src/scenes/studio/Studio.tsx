"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Studio({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = stage.current!;
    const media = matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)");
    const device = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (device.connection?.saveData || (device.deviceMemory ?? 8) <= 2) return;

    let controller: AbortController | undefined;
    function sync() {
      controller?.abort();
      observer.disconnect();
      if (media.matches) observer.observe(element);
    }

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || !media.matches) return;
        observer.disconnect();
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
        if (!context) return;
        const session = new AbortController();
        controller = session;
        canvas.addEventListener("webglcontextlost", () => session.abort(), {
          signal: session.signal,
        });
        try {
          const { mount } = await import("./blades");
          if (!session.signal.aborted) await mount(element, context, session);
        } catch {
          session.abort();
        }
      },
      { rootMargin: "450px" },
    );
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      observer.disconnect();
      controller?.abort();
    };
  }, []);
  return (
    <div
      ref={stage}
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[32rem] lg:max-w-none [&>canvas]:pointer-events-none [&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:size-full [&:has(canvas)>img]:invisible"
    >
      {children}
    </div>
  );
}
