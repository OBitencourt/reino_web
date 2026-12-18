import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import Artwork from "@/src/scenes/reino-logo/Artwork";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Reino Web — Estúdio digital independente",
  description: "Design e desenvolvimento de websites e experiências digitais.",
  robots: { index: false, follow: false },
};

const navigation = [
  ["Projetos", "/portfolio"],
  ["Serviços", "/#services"],
  ["Sobre", "/#about"],
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function Header() {
  const links = navigation.map(([label, href]) => (
    <Link key={href} href={href} className="py-3 transition-colors hover:text-(--cs)">
      {label}
    </Link>
  ));

  return (
    <header className="flex h-20 items-center justify-between border-b border-white/15 text-sm font-semibold md:h-24">
      <Link
        href="/"
        className="flex items-center gap-2 font-(family-name:--font-display) text-[22px] max-[375px]:text-lg font-bold tracking-[-.065em] md:text-[26px]"
      >
        <Image
          src="/brand/reino-web-logo.svg"
          alt=""
          width={32}
          height={38}
          className="w-6 md:w-8"
        />
        Reino Web
      </Link>
      <nav aria-label="Principal" className="hidden gap-10 md:flex">
        {links}
      </nav>
      <div className="flex items-center gap-3">
        <Link
          href="/#contact"
          className="flex min-h-11 items-center gap-3 max-[375px]:px-2 rounded-md border border-white/50 px-4 transition-colors hover:border-white hover:bg-white hover:text-black md:gap-6 md:px-5"
        >
          Contacto <Arrow className="size-4 max-[350px]:hidden" />
        </Link>
        <button
          type="button"
          popoverTarget="menu"
          aria-label="Menu"
          className="grid size-11 cursor-pointer place-items-center md:hidden"
        >
          <svg width="26" height="16" aria-hidden="true">
            <path stroke="currentColor" strokeWidth="2" d="M0 4h26M0 12h26" />
          </svg>
        </button>
        <nav
          id="menu"
          aria-label="Navegação móvel"
          popover="auto"
          className="fixed inset-x-5 top-20 w-auto max-h-[calc(100dvh-6rem)] rounded-md border border-white/25 bg-[#141414] p-5 text-lg text-white shadow-2xl backdrop:bg-black/50 [&_a]:block [&_a+a]:border-t [&_a+a]:border-white/15"
        >
          {links}
        </nav>
      </div>
    </header>
  );
}

export default function HeroLab() {
  return (
    <div
      lang="pt-PT"
      className={`${display.variable} overflow-clip bg-(--background) text-(--text-color) [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-(--cs)`}
    >
      <div className="mx-auto max-w-[1740px] px-5 sm:px-10 lg:px-[5.55vw]">
        <a
          href="#conteudo"
          className="sr-only z-10 bg-black focus:not-sr-only focus:absolute focus:p-4"
        >
          Saltar para o conteúdo
        </a>
        <Header />
        <main id="conteudo">
          <section
            aria-labelledby="headline"
            className="flex min-h-[calc(100svh-5rem)] flex-col md:min-h-[calc(100svh-6rem)]"
          >
            <div className="grid grow items-center gap-y-4 pt-10 sm:pt-14 lg:grid-cols-[53%_47%] lg:py-4">
              <div className="relative z-10 motion-safe:transition-transform motion-safe:duration-700 motion-safe:starting:translate-y-3">
                <p className="flex items-center gap-3 font-mono text-[11px] tracking-[.12em] text-[#ccc9d1] uppercase sm:text-xs">
                  <span className="size-2 rounded-full bg-(--cp)" />
                  Estúdio digital independente
                </p>
                <h1
                  id="headline"
                  className="mt-6 font-(family-name:--font-display) text-[clamp(2.6rem,15.2vw,5.75rem)] leading-[.98] font-medium tracking-[-.059em] text-[#f6f5f7] lg:mt-8 lg:text-[min(7.5vw,8.2rem)]"
                >
                  O digital
                  <br />
                  não precisa
                  <br />
                  ser comum<span className="text-(--cp)">.</span>
                </h1>
                <p className="mt-6 max-w-[25em] text-base leading-[1.55] text-[#b8b6be] sm:text-lg lg:mt-8 lg:text-[clamp(1.05rem,1.35vw,1.35rem)]">
                  Criamos websites e experiências digitais para marcas que querem destacar-se.
                </p>
                <div className="mt-7 motion-safe:transition-transform motion-safe:duration-700 motion-safe:delay-75 motion-safe:starting:translate-y-2 flex flex-wrap items-center gap-x-[clamp(1.25rem,2.4vw,3rem)] gap-y-2 text-sm max-[380px]:text-[13px] max-[380px]:gap-x-3 font-semibold lg:mt-10 lg:text-base">
                  <Link
                    href="/#contact"
                    className="group flex min-h-13 items-center gap-4 max-[380px]:gap-2 max-[380px]:px-3 rounded-md bg-(--cp) px-4 text-white transition-colors hover:bg-[#7021e3] sm:gap-7 sm:px-6 lg:min-h-15"
                  >
                    Iniciar um projeto{" "}
                    <Arrow className="motion-safe:transition-transform group-hover:motion-safe:translate-x-0.5 group-hover:motion-safe:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="group flex min-h-12 items-center gap-2 transition-colors hover:text-(--cs)"
                  >
                    Explorar projetos{" "}
                    <Arrow className="size-4 rotate-45 motion-safe:transition-transform group-hover:motion-safe:translate-x-1" />
                  </Link>
                </div>
              </div>
              <Artwork />
            </div>
            <a
              href="#projetos"
              className="flex min-h-16 items-center gap-4 font-mono text-[11px] tracking-[.14em] text-[#bebbc4] uppercase transition-colors hover:text-white lg:min-h-20"
            >
              <Arrow className="size-4 rotate-[135deg]" />
              Descer
              <span className="h-px grow bg-white/15" />
            </a>
          </section>
          <section
            id="projetos"
            className="grid min-h-[70svh] content-center gap-8 pb-16 lg:grid-cols-2 lg:items-center"
          >
            <h2 className="font-(family-name:--font-display) text-[clamp(2.5rem,7vw,7.5rem)] tracking-[-.07em]">
              <Link href="/portfolio" className="group inline-flex items-center gap-5">
                Projetos{" "}
                <Arrow className="size-[.8em] text-(--cs) motion-safe:transition-transform group-hover:motion-safe:-translate-y-1" />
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
