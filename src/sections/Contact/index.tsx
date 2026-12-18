import motion from "../motion.module.css";
import ContactForm from "./ContactForm";
import Arrow from "@/src/components/Arrow";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-clip bg-brand bg-linear-to-br from-brand to-[#6513dc] text-white [&_:focus-visible]:outline-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 640 480"
        fill="none"
        stroke="currentColor"
        className="pointer-events-none absolute -bottom-[35%] -left-[18%] -z-10 hidden w-[75%] text-white/[0.075] lg:block"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse
            key={i}
            cx="280"
            cy="370"
            rx="340"
            ry={100 + i * 9}
            transform={`rotate(${-35 + i * 2} 280 370)`}
          />
        ))}
      </svg>
      <div className="shell section-space grid items-start gap-8 max-sm:py-14 lg:grid-cols-[49%_1fr] lg:gap-[8%]">
        <div>
          <p className="caption mb-4 sm:mb-6">Contacto</p>
          <h2 id="contact-title" className="section-title">
            Vamos criar
            <span className="-mb-[.18em] block overflow-clip pb-[.18em]">
              <span className={`${motion.line} block`}>algo juntos?</span>
            </span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed sm:mt-6 sm:text-lg">
            Conte-nos o que tem em mente e o que gostaria de alcançar.
          </p>
          <div className="mt-5 flex flex-col items-start font-medium lg:mt-16 lg:text-lg">
            <a
              href="mailto:reinowebofficial@gmail.com"
              className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"
            >
              reinowebofficial@gmail.com
              <Arrow className="size-4" />
            </a>
            <a
              href="tel:+351912824064"
              className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"
            >
              +351 912 824 064
              <Arrow className="size-4" />
            </a>
          </div>
        </div>
        <noscript>
          Para entrar em contacto sem JavaScript, utilize o email ou o telefone acima.
        </noscript>
        <ContactForm />
      </div>
    </section>
  );
}
