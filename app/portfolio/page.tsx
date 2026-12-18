import Link from "next/link";
import Arrow from "@/src/components/Arrow";
import { ProjectGallery } from "@/src/sections/Projects";

export const metadata = { title: "Portfólio — Reino Web" };

export default function Portfolio() {
  return (
    <main className="shell pb-24">
      <Link
        href="/"
        className="group flex items-center gap-3 border-b border-line py-7 text-sm font-semibold hover:text-brand-soft"
      >
        <Arrow className="size-4 rotate-[225deg] motion-safe:transition-transform motion-safe:group-hover:-translate-x-1" />
        Voltar <span className="sr-only">à página inicial</span>
      </Link>
      <h1 className="section-title my-12 md:my-20">
        Portfólio<span className="text-brand">.</span>
      </h1>
      <ProjectGallery heading="h2" />
    </main>
  );
}
