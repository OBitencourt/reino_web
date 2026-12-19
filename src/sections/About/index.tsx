import motion from "../motion.module.css";
import Studio from "@/src/scenes/studio/Studio";
import Image from "next/image";
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-clip">
      <div className="shell grid items-center gap-10 py-20 lg:grid-cols-[46%_1fr] lg:gap-[8%] lg:py-28">
        <div className="lg:order-2">
          <p className="caption mb-7 flex items-center gap-3">
            <span className="size-2 rounded-full bg-brand" />
            Sobre o Reino Web
          </p>
          <h2 className="section-title" id="about-title">
            Um estúdio
            <br />à sua escala<span className="text-brand">.</span>
          </h2>
          <div className="mt-8 max-w-[32rem] space-y-5 leading-relaxed text-muted md:text-lg">
            <p>
              Somos um estúdio digital independente. Trabalhamos com pequenos negócios, empresas e
              marcas pessoais que querem uma presença própria na web.
            </p>
            <p>
              Fala diretamente com quem desenha e desenvolve o seu site. Começamos por perceber como
              trabalha, o que os clientes lhe perguntam e o que os ajuda a decidir.
            </p>
          </div>
        </div>
        <Studio>
          <div className="absolute -inset-[30%] bg-[radial-gradient(closest-side,#51179165,transparent)]" />
          <Image
            src="/images/reino-studio.webp"
            alt=""
            width={1400}
            height={1400}
            sizes="(min-width:1024px) 42vw, (min-width:640px) 512px,90vw"
            className={`${motion.sculpture} relative w-full`}
          />
        </Studio>
      </div>
    </section>
  );
}
