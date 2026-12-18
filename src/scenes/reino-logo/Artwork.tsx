"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

// The editorial content and poster also survive a failed dynamic import.
class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Orbits() {
  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      className="absolute -inset-[12%] size-[124%] -rotate-[28deg]"
    >
      <g stroke="#c6a9ff" strokeOpacity=".22" strokeWidth=".8">
        <ellipse cx="400" cy="400" rx="385" ry="182" />
        <ellipse cx="400" cy="400" rx="352" ry="154" />
      </g>
      <g fill="#c6a9ff">
        <circle cx="92" cy="291" r="3" />
        <circle cx="708" cy="509" r="3" />
      </g>
    </svg>
  );
}

export default function Artwork() {
  const stage = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const disable = useCallback(() => {
    setEnabled(false);
    setReady(false);
  }, []);
  const reveal = useCallback(() => setReady(true), []);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    function check() {
      const device = navigator as Navigator & {
        connection?: { saveData?: boolean };
        deviceMemory?: number;
      };
      if (!media.matches || device.connection?.saveData || (device.deviceMemory ?? 8) <= 2)
        return disable();
      const test = document.createElement("canvas").getContext("webgl2");
      if (!test) return disable();
      test.getExtension("WEBGL_lose_context")?.loseContext();
      setEnabled(true);
    }
    check();
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, [disable]);

  return (
    <div
      ref={stage}
      data-stage=""
      className="relative mx-auto aspect-square w-full max-w-[26rem] lg:w-[112%] lg:max-w-[max(28rem,calc(100svh-13rem))] lg:justify-self-center lg:mx-0"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -inset-[30%] bg-[radial-gradient(ellipse_at_50%_53%,#48119980,transparent_64%)]" />
        <Orbits />
        <Image
          src="/images/reino-logo-poster.webp"
          alt=""
          fill
          unoptimized
          priority
          className={ready ? "invisible" : ""}
        />
        {enabled && (
          <div className={ready ? "absolute inset-0" : "invisible absolute inset-0"}>
            <SceneBoundary onFailure={disable}>
              <Scene onReady={reveal} onFailure={disable} />
            </SceneBoundary>
          </div>
        )}
      </div>
      {ready && (
        <button
          type="button"
          aria-label="Repetir animação"
          title="Repetir animação"
          onClick={() => stage.current?.dispatchEvent(new Event("replay"))}
          className="absolute right-[5%] bottom-[1%] grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 text-white/85 transition-colors hover:border-white hover:bg-white/10"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 4v6h6M3 10a9 9 0 1 1 1.6 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
