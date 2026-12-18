import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import Home from "@/src/sections/Home";
import Projects from "@/src/sections/Projects";
import Services from "@/src/sections/Services";
import Process from "@/src/sections/Process";
import About from "@/src/sections/About";
import Contact from "@/src/sections/Contact";

export default function Page() {
  return (
    <div id="home">
      <a
        href="#conteudo"
        className="sr-only z-20 bg-black focus:not-sr-only focus:absolute focus:p-4"
      >
        Saltar para o conteúdo
      </a>
      <div className="shell">
        <Header projectsHref="#projetos" />
      </div>
      <main id="conteudo">
        <div className="overflow-clip">
          <div className="shell">
            <Home projectsHref="#projetos" />
          </div>
        </div>
        <Projects />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
