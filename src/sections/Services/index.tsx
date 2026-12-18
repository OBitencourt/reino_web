import motion from "../motion.module.css";
import Illustration, { ServiceIcon } from "./Illustration";
import Stories from "./Stories";
import Arrow from "@/src/components/Arrow";

const services = [
  {
    title: "Web design",
    copy: "Definimos a estrutura, os textos em destaque e os percursos de navegação. Pode experimentar o protótipo no telemóvel e no computador antes de avançarmos para o código.",
    scope: "Arquitetura de informação, UX/UI e prototipagem",
  },
  {
    title: "Desenvolvimento web",
    copy: "Construímos sites, lojas online e aplicações à medida. Ligamos os formulários, as reservas ou os pagamentos às ferramentas que já utiliza.",
    scope: "Websites, comércio eletrónico e integrações",
  },
  {
    title: "Desenvolvimento criativo",
    copy: "Quer mostrar um produto de vários ângulos ou explicar como funciona? Criamos interações e animações com uma versão estática para quem prefere menos movimento.",
    scope: "Animação, experiências interativas e 3D",
  },
  {
    title: "Design digital",
    copy: "Adaptamos a identidade da sua marca aos formatos que utiliza todos os dias. Criamos peças e modelos que pode reutilizar na próxima campanha.",
    scope: "Redes sociais, campanhas e materiais digitais",
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="shell">
      <div className="section-space grid gap-10 border-t border-line lg:grid-cols-[39%_1fr] lg:gap-[6%]">
        <div className="lg:sticky lg:top-20 lg:self-start">
          <h2 className="section-title" id="services-title">
            Serviços<span className="text-brand">.</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
            Podemos criar o seu site de raiz ou trabalhar consigo numa parte específica do projeto.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-brand-soft hover:text-white"
          >
            Falar sobre um projeto <Arrow className="size-4" />
          </a>
        </div>
        <Stories>
          {services.map(({ title, copy, scope }, index) => (
            <details
              key={title}
              open={index === 0}
              className={`${motion.service} group border-b border-line`}
            >
              <summary className="flex min-h-20 cursor-pointer list-none items-center gap-3 py-6 md:gap-6 md:py-8 [&::-webkit-details-marker]:hidden">
                <ServiceIcon index={index} />
                <span className="min-w-0 grow font-display text-[clamp(1.35rem,2.4vw,2.8rem)] leading-[1.1] tracking-[-.045em] transition-colors group-hover:text-brand-soft">
                  {title}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-6 shrink-0 group-open:text-brand-soft"
                >
                  <path d="M2 12h20" />
                  <path
                    d="M12 2v20"
                    className="origin-center motion-safe:transition-transform group-open:rotate-90"
                  />
                </svg>
              </summary>
              <Illustration index={index} />
              <div className="max-w-[38rem] py-8 md:pl-12">
                <p className="leading-relaxed text-muted md:text-lg">{copy}</p>
                <p className="mt-4 text-sm font-medium">{scope}</p>
              </div>
            </details>
          ))}
        </Stories>
      </div>
    </section>
  );
}
