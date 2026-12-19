"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Stories({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.toggleAttribute(
            "data-playing",
            entry.isIntersecting && entry.intersectionRatio >= 0.2,
          );
      },
      { threshold: 0.2 },
    );
    root.current?.querySelectorAll("details > svg").forEach((svg) => observer.observe(svg));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="border-t border-line">
      {children}
    </div>
  );
}
