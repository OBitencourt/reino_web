import motion from "@/src/sections/motion.module.css";
import Link from "next/link";
import Arrow from "./Arrow";

export default function Footer() {
  return (
    <footer className="shell pt-12 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <nav
          aria-label="Rodapé"
          className="flex flex-wrap gap-x-6 text-sm max-[355px]:grid max-[355px]:grid-cols-2 font-semibold sm:gap-x-10 [&_a]:py-3 [&_a:hover]:text-brand-soft"
        >
          <Link href="/portfolio">Portfólio</Link>
          <a href="#services">Serviços</a>
          <a href="#process">Processo</a>
          <a href="#about">Sobre</a>
        </nav>
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-3 text-sm hover:text-brand-soft"
        >
          Voltar ao topo <Arrow className="size-5 -rotate-45" />
        </a>
      </div>
      <div
        aria-hidden="true"
        className={`${motion.signature} my-12 text-center font-display text-[min(18.35vw,20rem)] leading-[.9] font-medium tracking-[-.065em]`}
      >
        Reino Web<span className="text-brand">.</span>
      </div>
      <p className="border-t border-line pt-6 text-sm text-muted">
        © {new Date().getFullYear()} Reino Web
      </p>
    </footer>
  );
}
