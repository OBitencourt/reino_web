# AGENTS.md — Reino Web 2.0

## Missão
Transformar o Reino Web num estúdio digital independente, premium e acessível a pequenos e médios negócios. O site é ao mesmo tempo uma ferramenta de aquisição de clientes e uma demonstração de design e engenharia criativa. A direção aprovada é **Editorial & Imersivo**: base editorial minimalista, preto/roxo/branco, com momentos 3D de alto impacto visual.

Arthur deseja utilizar GPT-6.3 Astra no Codex quando disponível. A escolha do modelo é feita pelo utilizador, na interface do Codex; este ficheiro não altera o modelo. O código deve continuar fácil de ler, editar e manter manualmente. Criatividade e complexidade são bem-vindas na camada de motion/3D, mas não justificam complicar o resto da aplicação.

## Leia antes de trabalhar
1. [Direção criativa](docs/CREATIVE_DIRECTION.md): posicionamento, conteúdo e referências.
2. [Design system](docs/DESIGN_SYSTEM.md): tokens, tipografia, layout e componentes.
3. [Motion e 3D](docs/MOTION_GUIDELINES.md): requisitos técnicos e visuais dos efeitos.
4. [Plano de implementação](docs/IMPLEMENTATION_PLAN.md): ordem, checkpoints, tarefas e critérios de aceitação.

Em caso de conflito, os pedidos explícitos mais recentes do Arthur prevalecem. Não trate sugestões e metas futuras como requisitos verificados. Não execute uma fase posterior sem aprovação do checkpoint anterior. Implemente efetivamente a fase pedida; não termine só com um plano, exceto quando a tarefa for uma auditoria.

## Baseline conhecida (análise estática do ZIP original, dezembro de 2026)
- Next.js 15.3.2, React 19, TypeScript, App Router. npm e package-lock.json.
- Tailwind CSS v4 e @tailwindcss/postcss já configurados; app/globals.css importa Tailwind.
- Styled Components 6 ainda usado em src/style.ts, Header, Home, About, Contact e Toasty; app/registry.tsx e next.config.ts incluem integração SSR/compilador.
- motion instalado; Appear e SecondAppear usam motion/react. movingDotsSide importa framer-motion (transitivo de motion no lockfile); normalizar/remover quando deixar de ser necessário.
- Rotas / e /portfolio. Homepage integra Header, Home, Services, About e Contact, tendo "use client" no nível da página.
- A seleção original foi substituída por decisão de Arthur na segunda ronda de polimento. Em app/portfolio/projects.ts manter apenas Flux e Shard, ambos em fase de design UX/UI. Usar os PNG e links Dribbble originais. Só alterar o estado de Flux quando houver confirmação. Não apresentar demos funcionais, código ou trabalho pago.
- Contact usa EmailJS; preservar envio e dados de contacto existentes até decisão explícita em contrário. Não enviar mensagens reais nos testes sem autorização.
- Problemas observados: bloqueio de scroll por 3 s em Home; navegação home aponta para ID ausente; cor global usa --foreground não definido; links/controles pouco semânticos; metadados HTML em inglês apesar de conteúdo português; CSS misto; várias imagens PNG pesadas; Contact/Toasty em JS. Verificar no checkout atual antes de alterar.
- O SVG atualizado fornecido pelo Arthur está neste pacote em public/brand/reino-web-logo.svg; ele, e não o SVG anterior em public/images, é a referência visual. Preserve-o.
- Não se executou o build nem a aplicação original durante a análise. Não presuma que dependências, scripts, formulário, links externos ou responsividade foram testados. Blender 4.3.2 estava disponível no ambiente de preparação dos documentos, não necessariamente no Codex do Arthur.

## Decisões vigentes após a fase 3
- Conservar a Hero aprovada, alumínio A, Space Grotesk + Manrope e PT-PT. A autorização de polimento inclui a apresentação em /portfolio. A fase 4 e os casos individuais aguardam aprovação.
- Usar Lenis global no layout para o rato, com um único ticker GSAP sincronizado com ScrollTrigger. Manter scroll nativo em touch e movimento reduzido, foco, histórico e âncoras. Não instalar um segundo controlador.
- Manter a galeria comum às duas rotas, as quatro narrativas SVG de serviços, o processo geométrico e as 31 lâminas do R. Garantir as alternativas estáticas. Ver docs/PROGRESS.md antes de alterar estas decisões.

## Regras técnicas obrigatórias
- Tailwind CSS v4 como sistema principal de estilos. Não introduzir Styled Components; após a migração, remover seus imports, registry, configuração e dependência, com lockfile atualizado. Durante o protótipo isolado os componentes antigos podem continuar intactos.
- CSS global só para tokens, fontes, resets, utilitários realmente partilhados e efeitos que não ficam claros em classes Tailwind. CSS Modules ou shaders/estilos específicos de cena só quando justificam sua existência. Inline styles apenas para valores dinâmicos ou APIs que exigem.
- Preferir React Server Components, com componentes client pequenos apenas onde necessário: menu, formulário, motion, Canvas. Não transformar a página inteira em client component.
- TypeScript estrito e tipos específicos, sem any por conveniência. Componentes com nomes descritivos, JSX claro, funções pequenas, props explícitas. Evitar abstrações prematuras, providers globais e bibliotecas redundantes. Não introduzir uma arquitetura empresarial para um site de estúdio.
- Manter o conteúdo e os dados de portfólio em estruturas tipadas simples; não adicionar CMS, base de dados, auth ou backend sem requisito.
- Usar next/link para navegação interna, âncoras semânticas para secções e next/image para imagens quando adequado. Botões são para ações, links para navegação.
- Manter versões atuais no protótipo, salvo incompatibilidade demonstrada. Antes de alterar dependências, verificar compatibilidade com Next/React e justificar. Não fazer upgrades de major versão incidentalmente nem adicionar bibliotecas só porque são populares.
- Separar código de cena, matemática, GLSL, animações GSAP e assets do conteúdo editorial. Preferir CSS para microinterações, GSAP para timeline/scroll e R3F/Three.js para 3D. Motion só se já necessário e sem duplicar controladores.
- Limpar listeners, timelines, observers, loaders, timers e recursos GPU no unmount. Não usar hacks de scroll, setTimeout arbitrário para layout nem esconder conteúdo esperando uma animação.
- Imagens e modelos originais/licenciados. Não copiar código, modelos, layouts integrais, textos ou identidade de sites de referência; não hotlinkar imagens. Documentar fontes/licenças de recursos externos. Não usar dados fictícios como prova social.
- Texto visível em português consistente (PT-PT aprovado por Arthur). Identificadores técnicos em inglês. Preservar nomes de projetos e termos de marca. Não acrescentar ® sem confirmação de registo.

## Organização sugerida (adaptável, sem reorganizar tudo no primeiro commit)
```
app/
  layout.tsx
  page.tsx
  globals.css
  portfolio/
src/
  components/layout/
  components/ui/
  components/motion/
  sections/
  scenes/reino-logo/
  hooks/
  data/
  lib/
public/
  brand/
  images/
  models/
  videos/
scripts/
  blender/
docs/
```
Não crie diretórios vazios ou wrappers genéricos que não são necessários. Preserve rotas e assets existentes enquanto migra. Se uma estrutura menor for mais clara, mantenha-a.

## Qualidade, acessibilidade e performance
- Priorizar experiência mobile e desktop; testar 390x844, 768x1024, 1440x900 e 1920x1080, e tamanhos intermédios. Testar teclado, foco visível, menu, formulário e navegação. Sem scroll horizontal involuntário.
- Respeitar prefers-reduced-motion e garantir fallback estático fiel ao logo se WebGL falhar, for indisponível ou não for desejável. Conteúdo e CTA visíveis sem WebGL e sem esperar pelo asset.
- Não bloquear scroll inicial, não exigir hover para encontrar informação; sem autoplay sonoro; usar headings, landmarks, labels, alt, aria quando necessário. Decorações visuais com aria-hidden quando apropriado.
- Otimizar imagens, fontes, vídeos e modelos; carregar cenas pesadas sob demanda, sem comprometer LCP e interação. Medir, não prometer scores/performance sem teste.
- Validação de cada fase: npm ci (quando necessário), npx tsc --noEmit, npm run lint (ou script equivalente documentado), npm run build e browser quando disponíveis. Conferir os scripts atuais antes de usar; o lint original é next lint. Não esconder erros desabilitando lint/types, nem inventar testes executados.
- Inspecionar screenshots desktop/mobile, consola e rede. Testar os estados de erro, animações reduzidas e fallback relevantes. Para contacto, mockar envio/erro sem enviar emails reais.
- Meta de acessibilidade: WCAG 2.2 AA como objetivo de design, sem alegar conformidade integral até auditoria. Meta de desempenho: bons Core Web Vitals em produção; relatório de laboratório não equivale a dados reais.

## Fluxo e entregáveis
- Começar verificando git status, instruções locais, checkout real e ferramentas (node/npm, browser/Playwright e Blender/Python se relevante). Nunca apagar alterações do utilizador ou reverter ficheiros não relacionados.
- Trabalhar numa branch de redesign criada/confirmada pelo Arthur. Não fazer push, merge, deploy, commit automático, compras ou ações externas sem autorização.
- Manter cada fase pequena, apresentar opções visuais quando há decisões subjetivas; entregar screenshots/renders reais, comandos e estado dos testes, e apontar o que falta. Distinguir resultados executados de propostas e bloqueios.
- Conservar scripts de criação dos assets 3D e fonte editável (quando gerada); entregar também exportação web otimizada.
- Ao fechar cada tarefa, listar alterações, ficheiros importantes, testes executados/resultados, limitações, como revisar e próximo checkpoint. Se uma validação falhar, corrigir os problemas do escopo ou reportar claramente a impossibilidade. Não declarar uma fase aprovada por conta própria.
