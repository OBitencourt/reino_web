import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Home from "@/src/sections/Home";

import Header from "@/src/components/Header";
import Arrow from "@/src/components/Arrow";

export const metadata: Metadata = {
  title: "Reino Web — Estúdio digital independente",
  description: "Design e desenvolvimento de websites e experiências digitais.",
  robots: { index: false, follow: false },
};

export default function HeroLab() {
  return (
    <div className="overflow-clip">
      <div className="shell">
        <a
          href="#conteudo"
          className="sr-only z-10 bg-black focus:not-sr-only focus:absolute focus:p-4"
        >
          Saltar para o conteúdo
        </a>
        <Header />
        <main id="conteudo">
          <Home projectsHref="/portfolio" />
          <section
            id="projetos"
            className="grid min-h-[70svh] content-center gap-8 pb-16 lg:grid-cols-2 lg:items-center"
          >
            <h2 className="font-display text-[clamp(2.5rem,7vw,7.5rem)] tracking-[-.07em]">
              <Link href="/portfolio" className="group inline-flex items-center gap-5">
                Projetos{" "}
                <Arrow className="size-[.8em] text-brand-soft motion-safe:transition-transform group-hover:motion-safe:-translate-y-1" />
              </Link>
            </h2>
            <Link href="/portfolio" className="group overflow-hidden rounded-md">
              <Image
                src="/images/Design-Flux-LandingPage.png"
                alt="Ver Flux no portfólio"
                width={960}
                height={540}
                sizes="(min-width: 1024px) 44vw, 90vw"
                className="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:motion-safe:scale-105"
              />
            </Link>
          </section>
        </main>
      </div>
    </div>
  );
}
