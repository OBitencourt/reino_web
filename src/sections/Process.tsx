import type { CSSProperties } from "react";
import motion from "./process.module.css";

const steps = [
  [
    "Descoberta",
    "Conversamos sobre o negócio, o público e o que deve acontecer quando alguém visita o site.",
  ],
  [
    "Design",
    "Organizamos os conteúdos e desenhamos um protótipo para testar consigo a navegação e o estilo visual.",
  ],
  [
    "Desenvolvimento",
    "Passamos do protótipo ao código, integramos as funcionalidades e testamos o site em vários ecrãs.",
  ],
  [
    "Lançamento",
    "Revemos os últimos detalhes em conjunto, publicamos o site e mostramos como atualizar os conteúdos.",
  ],
];

function Study({ step }: { step?: number }) {
  return (
    <svg
      viewBox="-105 -100 210 200"
      fill="none"
      stroke="currentColor"
      className={step === undefined ? motion.sequence : motion.study}
      data-step={step}
      aria-hidden="true"
    >
      {Array.from({ length: 19 }, (_, i) => (
        <rect
          key={i}
          style={{ "--i": i - 9 } as CSSProperties}
          x="-50"
          y="-50"
          width="100"
          height="100"
          rx="50"
        />
      ))}
    </svg>
  );
}

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-[#efedf4] text-background">
      <div className="shell section-space">
        <h2 id="process-title" className="section-title">
          Da ideia ao lançamento<span className="text-brand">.</span>
        </h2>
        <div className={`${motion.journey} mt-12 lg:mt-20`}>
          <div className={motion.stage} aria-hidden="true">
            <Study />
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t border-black/30">
                <div className="flex items-start justify-between pt-5 pb-3">
                  <span className="caption">Fase 0{i + 1}</span>
                  <Study step={i} />
                </div>
                <h3 className="font-display text-[clamp(1.7rem,2.1vw,2.25rem)] leading-tight font-medium tracking-[-.055em]">
                  {title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-[#434149] lg:text-lg">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
