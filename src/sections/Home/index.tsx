import Link from "next/link";
import Arrow from "@/src/components/Arrow";
import Artwork from "@/src/scenes/reino-logo/Artwork";

export default function Home({ projectsHref }: { projectsHref: string }) {
  return (
    <section
      aria-labelledby="headline"
      className="flex min-h-[calc(100svh-5rem)] flex-col md:min-h-[calc(100svh-6rem)]"
    >
      <div className="grid grow items-center gap-y-4 pt-10 sm:pt-14 lg:grid-cols-[53%_47%] lg:py-4">
        <div className="relative z-10 motion-safe:transition-transform motion-safe:duration-700 motion-safe:starting:translate-y-3">
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[.12em] text-[#ccc9d1] uppercase sm:text-xs">
            <span className="size-2 rounded-full bg-brand" />
            Estúdio digital independente
          </p>
          <h1
            id="headline"
            className="mt-6 font-display text-[clamp(2.6rem,15.2vw,5.75rem)] leading-[.98] font-medium tracking-[-.059em] text-[#f6f5f7] lg:mt-8 lg:text-[min(7.5vw,8.2rem)]"
          >
            O digital
            <br />
            não precisa
            <br />
            ser comum<span className="text-brand">.</span>
          </h1>
          <p className="mt-6 max-w-[25em] text-base leading-[1.55] text-muted sm:text-lg lg:mt-8 lg:text-[clamp(1.05rem,1.35vw,1.35rem)]">
            Criamos websites e experiências digitais para marcas que querem destacar-se.
          </p>
          <div className="mt-7 motion-safe:transition-transform motion-safe:duration-700 motion-safe:delay-75 motion-safe:starting:translate-y-2 flex flex-wrap items-center gap-x-[clamp(1.25rem,2.4vw,3rem)] gap-y-2 text-sm max-[380px]:text-[13px] max-[380px]:gap-x-3 font-semibold lg:mt-10 lg:text-base">
            <Link
              href="/#contact"
              className="group flex min-h-13 items-center gap-4 max-[380px]:gap-2 max-[380px]:px-3 rounded-md bg-brand px-4 text-white transition-colors hover:bg-[#7021e3] sm:gap-7 sm:px-6 lg:min-h-15"
            >
              Iniciar um projeto{" "}
              <Arrow className="motion-safe:transition-transform group-hover:motion-safe:translate-x-0.5 group-hover:motion-safe:-translate-y-0.5" />
            </Link>
            <Link
              href={projectsHref}
              className="group flex min-h-12 items-center gap-2 transition-colors hover:text-brand-soft"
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
  );
}
