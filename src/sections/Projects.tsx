import Image from "next/image";
import Link from "next/link";
import { projects, statusLabel } from "@/app/portfolio/projects";
import Arrow from "@/src/components/Arrow";
import motion from "./motion.module.css";

export function ProjectGallery({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <div className="grid gap-16 md:gap-24 xl:gap-36">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className="group relative grid items-center gap-6 md:grid-cols-12 md:gap-0"
        >
          <div
            className={`${motion.preview} relative isolate aspect-[1.25] overflow-hidden rounded-md bg-surface md:col-span-8 md:aspect-[1.38] ${index % 2 ? "md:order-last" : ""}`}
          >
            <div className={`${motion.pan} absolute inset-0`}>
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width:1740px) 1030px, (min-width:768px) 60vw,94vw"
                className={`object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 ${project.name === "Flux" ? "object-top" : ""}`}
              />
            </div>
          </div>
          <div className={`md:col-span-4 ${index % 2 ? "md:pr-[4vw]" : "md:pl-[4vw]"}`}>
            <p className="caption flex items-center gap-3 text-brand-soft max-lg:tracking-tight">
              <span>0{index + 1}</span>
              <span className="h-px w-8 bg-current md:max-lg:w-4" />
              {statusLabel[project.status]}
            </p>
            <Heading className="my-4 overflow-clip font-display text-[clamp(3.75rem,7.6vw,8.5rem)] leading-[1.04] font-medium tracking-[-.075em] xl:my-6">
              <span className={motion.name}>{project.name}</span>
            </Heading>
            <p className="max-w-sm leading-relaxed text-muted lg:text-lg">{project.description}</p>
            <a
              href={project.designUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 mt-5 inline-flex min-h-11 items-center gap-6 border-b border-white/40 text-sm font-semibold transition-colors group-hover:text-brand-soft xl:mt-10"
            >
              Ver design no Dribbble<span className="sr-only"> de {project.name}</span>
              <Arrow className="size-4 motion-safe:transition-transform group-hover:motion-safe:translate-x-1 group-hover:motion-safe:-translate-y-1" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      className="shell pt-12 pb-20 md:pt-20 md:pb-32"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-16">
        <h2 className="section-title" id="projects-title">
          Projetos
          <br className="sm:hidden" /> selecionados<span className="text-brand">.</span>
        </h2>
        <Link
          href="/portfolio"
          className="group flex min-h-11 items-center gap-4 border-b border-white/50 text-sm font-semibold transition-colors hover:text-brand-soft"
        >
          Ver portfólio{" "}
          <Arrow className="size-4 motion-safe:transition-transform group-hover:motion-safe:translate-x-1" />
        </Link>
      </div>
      <ProjectGallery heading="h3" />
    </section>
  );
}
