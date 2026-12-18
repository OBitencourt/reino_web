type Project = {
  id: number;
  name: string;
  status: "design" | "development" | "published";
  description: string;
  designUrl: string;
  image: string;
  alt: string;
};

export const statusLabel = {
  design: "Apenas design UX/UI",
  development: "Em desenvolvimento",
  published: "Publicado",
} satisfies Record<Project["status"], string>;

export const projects: Project[] = [
  {
    id: 1,
    name: "Flux",
    status: "design",
    description:
      "Uma interface para programadores organizarem o dia entre sessões de programação, projetos e tarefas.",
    designUrl: "https://dribbble.com/shots/26520217-Flux-Routine-management-for-developers",
    image: "/images/Design-Flux-LandingPage.png",
    alt: "Ecrãs do Flux com destaques em verde sobre fundo preto.",
  },
  {
    id: 4,
    name: "Shard",
    status: "design",
    description:
      "Um conceito de página para apresentar os serviços de uma empresa fictícia de inteligência artificial.",
    designUrl: "https://dribbble.com/shots/26688549-Shard-AI-Fictional-AI-Company",
    image: "/images/DesignShard-LandingPage.png",
    alt: "Composição monocromática da Shard com um eclipse no ecrã principal.",
  },
];
