import Link from "next/link";
import Image from "next/image";
import Arrow from "../Arrow";
import MobileMenu from "./MobileMenu";
export default function Header({ projectsHref = "/portfolio" }: { projectsHref?: string }) {
  const links = [
    ["Projetos", projectsHref],
    ["Serviços", "/#services"],
    ["Sobre", "/#about"],
  ].map(([label, href]) => (
    <Link key={href} href={href} className="py-3 transition-colors hover:text-brand-soft">
      {label}
    </Link>
  ));

  return (
    <header className="flex h-20 items-center justify-between border-b border-white/15 text-sm font-semibold md:h-24">
      <Link
        href="/#home"
        className="flex items-center gap-2 font-display text-[22px] max-[375px]:text-lg font-bold tracking-[-.065em] md:text-[26px]"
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
        <MobileMenu>{links}</MobileMenu>
      </div>
    </header>
  );
}
