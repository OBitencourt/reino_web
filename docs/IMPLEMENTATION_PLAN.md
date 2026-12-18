# Reino Web 2.0 — Plano de implementação e handoff para Codex

## Estado inicial
A direção Editorial & Imersivo, paleta de marca, uso de Tailwind e objetivo de qualidade premium foram acordados. Os detalhes de tipografia, acabamentos 3D, copy e animações serão refinados por protótipo. A análise estática do ZIP original está resumida em AGENTS.md; o projeto original não foi alterado nem executado nesta preparação. Confirmar no checkout real.

## Contrato de trabalho
Executar apenas a fase solicitada, com uma iteração de alto acabamento e evidência visual; não acumular as sete fases num prompt. Arthur escolhe GPT-6.3 Astra no Codex quando disponível. Guarda-se o site atual como baseline. O agente deve verificar as ferramentas disponíveis e informar qualquer bloqueio, sem alegar que instalou ou executou algo que não ocorreu.

No final de cada fase: entregar mudanças e racional, screenshots/renders, testes e resultados, limitações, caminhos e instrução para Arthur testar. Propor um commit lógico quando a fase passar; não commitar, enviar ao remoto, integrar ou publicar sem pedido.

## Fase 0 — Baseline e ambiente (incluir no início do protótipo)
1. Confirmar diretório, git status, branches, alterações não commitadas e AGENTS.md. Não apagar trabalho existente. Se não estiver numa branch dedicada, solicitar autorização antes de mudar de branch.
2. Conferir package.json, package-lock, Next config, app/layout, globals, rotas, assets e formulário. Confirmar SVG novo em public/brand/reino-web-logo.svg; se ausente, parar para solicitar o ficheiro.
3. Verificar node/npm, gestor de pacotes, tsc, browser/Playwright e Blender/Python. Confirmar dependências atuais e se podem ser instaladas via npm; não pressupor internet/browser disponíveis.
4. Tentar baseline npm ci, npx tsc --noEmit, lint/build conforme scripts e executar / e /portfolio se possível. Capturar screenshots desktop e mobile e erros existentes, sem enviar formulário real. Se testes bloqueados, registar motivo/explícito, não inventar. Tratar apenas blockers necessários à fase atual.
5. Criar docs/PROGRESS.md com data, status e distinção entre observado/testado/proposto/pendente, decisões e próximo passo.

## Fase 1 — Prototipar Hero e logo 3D (primeira execução criativa)
**Escopo:** rota de laboratório isolada (ex.: app/lab/hero/page.tsx, URL /lab/hero), sem substituir a homepage atual. Não expor a rota em sitemap/nav públicos; marcar metadados noindex, nofollow e eliminar/desativar antes de lançamento. Usar Tailwind exclusivamente no laboratório; o Styled Components legado permanece fora do escopo de migração nesta fase.
- Criar dois renders de materiais do logo fiel ao SVG, frontal e 3/4, seguindo MOTION_GUIDELINES.md. Comparar silhueta. Selecionar provisoriamente o acabamento mais legível e premium, justificar com imagens; aprovação final do Arthur.
- Criar pipeline reproduzível de geração do GLB, com poster real; se Blender indisponível, criar alternativa procedural fiel ou bloquear a parte que não puder ser validada (não usar uma torre genérica como concluída).
- Construir a composição Hero: título, subtítulo, CTA, header simples, artwork 3D/poster; incluir uma pequena secção de teste de scroll que deixe ver a transição. CTAs levam a destinos reais do site atual ou âncoras claras, não ações falsas. Sem mockups como conteúdo final.
- Prototipar tipografia principal e, se possível, comparar 2 alternativas com screenshots sem instalar fontes redundantes em produção. Usar CSS/Tailwind/GSAP/Three.js apenas conforme necessidade; integrar de forma isolada. Não editar serviços, contato, projetos ou homepage existente.
- Testar 1440x900, 390x844, tablet e desktop largo; reduced-motion, touch, fallback, CTA, sem scroll horizontal, erros de rede/console e build/type check. Demonstrar os principais estados do motion (screenshot/vídeo curto gravado se houver browser). Comparar performance aproximada/tamanho do asset.
**Gate:** Arthur aprova logo, materiais, tipografia, composição, legibilidade e motion. Não avançar para Fase 2 até aprovação.

## Fase 2 — Migração técnica Tailwind e estrutura
Objetivo: construir fundação simples e remover Styled Components, mantendo funcionalidade.
- Converter src/style.ts e style.ts de Header/Home/About/Contact/Toasty para Tailwind v4 e componentes simples; remover registry e compiler flag no next.config quando não houver consumidores. Remover dependência styled-components e atualizar lockfile com npm. Confirmar pesquisa global sem imports/referências ativas (histórico em docs permitido).
- Resolver tokens do app/globals.css, aplicar fonte validada e lang pt-PT se aprovado. Separar homepage server e interações client. Migrar Contact/Toasty JS para TS quando fizer parte da alteração; preservar funcionamento.
- Corrigir scroll inicial bloqueado, home anchor, semântica de navegação, menu mobile e limpeza de efeitos. Substituir links internos por next/link/âncoras, não router.push para simples link.
- Manter / e /portfolio, conteúdo/dados/links verdadeiros, EmailJS e configurações. Não alterar template/serviço de email sem autorização; migrar IDs públicos para env NEXT_PUBLIC_ se útil, documentar .env.example sem valores reais, garantir setup local. Não expor segredos num bundle; validar config, reduzir duplicações e tratar falhas. Nunca enviar emails de teste a clientes sem permissão.
- Corrigir lint/types apenas quando necessário, mantendo regras. Sem upgrades arbitrários, sem massive rewrite que não seja necessária para migração.
**Gate:** build/typecheck/lint reportados, páginas existentes acessíveis, sem styled-components ativo, browser mobile/desktop validado e diffs revisáveis.

## Fase 3 — Homepage completa
Implementar e revisar por secção; passos recomendados:
1. Header e Hero aprovada, integrando a cena, poster e fallback.
2. Projetos selecionados e showreel opcional (somente material verdadeiro).
3. Serviços com lista expansível e interação opcional.
4. Processo (desktop sticky apenas se valor demonstrado; mobile em fluxo).
5. Sobre, contacto e footer com copy verdadeira e forte CTA.
Reutilizar os tokens e layout aprovados, criar recursos autorais e otimizar imagens. Validar cada secção antes de adicionar camada de motion. Refatorar apenas o que é necessário. Não acrescentar filler.
**Gate:** screenshot full page e detalhe desktop/mobile, CTA e navegação ancorada funcionais, reduzido/fallback sem perda de conteúdo, sem layout shift grave, teste de formulário com mock.

### Segunda ronda de polimento da fase 3
- A seleção autorizada por Arthur substitui a do levantamento original, também na rota /portfolio. Flux e Shard são estudos de UX/UI. Conservar imagens e destinos Dribbble.
- Integrar Lenis global, animações SVG nos serviços, sequência de formas no Processo e variação da escultura do Sobre. Comparar transferências antes e depois, testar em movimento, documentar vídeos e fallbacks.
- Aguardar nova aprovação visual antes da fase 4.

## Fase 4 — Portfólio e cases
- Manter Flux e Shard e confirmar o estado de cada projeto com Arthur antes de qualquer alteração. Otimizar imagens. Dados tipados simples, sem CMS obrigatório.
- Se aprovado, adicionar /portfolio/[slug] e cases completos baseados nos materiais disponíveis. Validar links externos, sem inventar live demos ou métricas. Se faltar material, indicar projeto conceptual/estudo e não escrever resultados fictícios.
- Verificar SEO/metadados por rota, links, voltar, transições e 404. Não duplicar informação irrelevante.
**Gate:** todos os links e páginas existentes não regrediram; casos têm conteúdo real e imagens legíveis; projetos futuros são separados e identificados.

## Fase 5 — Polimento, acessibilidade e QA
- Testar 390x844, 768x1024, 1440x900, 1920x1080 e larguras pequenas/zoom. Navegação por teclado, leitor de ecrã/landmarks quando possível, contraste, reduced-motion, fallback sem WebGL, tab oculta, scroll reverso, carga lenta, perda de contexto e mudança de rota.
- Testar formulário: vazio/invalid, loading, sucesso e erro mockado, dupla submissão, configuração ausente. Preservar valores úteis em caso de erro; não enviar real. Verificar links de email/telefone.
- Otimizar assets, bundle, fonts, GLB e imagens. Medir antes/depois (Lighthouse local se disponível; registar ambiente e limitações). Não declarar performance de campo ou 100/100 sem evidência; objetivo é rapidez real.
- Validar SEO: title/description, lang, headings, OG/desenhos da marca, canonical/sitemap/robots quando domínio confirmado. Remover rota /lab ou evitar index/publicação. Não inventar domínio ou social links. Rever privacidade de formulário e analytics antes de publicar; sem analytics/consent banner adicionados sem requisito.
- Rodar npm ci, lint, tsc, build, smoke tests e inspeção visual; corrigir regressões. Documentar como iniciar, atualizar conteúdo e regenerar logo. 
**Gate:** checklist completa (pass/fail/not run + evidência); Arthur aprova release candidate.

## Fase 6 — Lançamento e expansão (apenas autorizado)
Confirmar domínio, deploy, variáveis e canal de contacto. Não publicar nem fazer push/merge sozinho. Depois, preparar projetos conceptuais independentes para restaurante, imobiliária, barbearia, estética e automóvel, cada um com identidade própria e funcionalidades de demonstração honestas. Não incluir todo esse trabalho no redesign.

## Critérios transversais / registro de evidência
| Verificação | Evidência mínima |
|---|---|
| Código | comandos e resultado real de lint/type/build; diffs limitados |
| Visual | screenshots reais por viewport, estado e rota; renders 3D quando aplicável |
| Interação | roteiro de teclado, menu, links, CTA, scroll e estados do formulário |
| 3D | silhueta frontal, GLB reaberto, tamanho, fallback, reduced-motion |
| Performance | assets principais e medições comparáveis quando disponíveis |
| Conteúdo | serviços reais, dois estudos de UX/UI e links de design, sem provas sociais inventadas |
| Entrega | o que foi feito, o que falta e passos de revisão; nenhum deploy automático |

## Sequência sugerida de commits (Arthur decide quando executar)
- docs: add Reino Web redesign brief
- feat: prototype hero and brand sculpture
- refactor: migrate legacy styles to Tailwind
- feat: rebuild homepage editorial layout
- feat: refine portfolio and project case studies
- fix: polish responsive motion and accessibility
Separar assets grandes quando fizer sentido. Commits/títulos opcionais; não falsificar histórico.

## Prompt inicial — copiar para Codex (GPT-6.3 Astra, se disponível)

> Estamos a iniciar o redesign do Reino Web. Leia AGENTS.md e os quatro documentos em docs/ antes de alterar código. Use a direção Editorial & Imersivo como referência, mas execute somente as fases 0 e 1 descritas em IMPLEMENTATION_PLAN.md. Verifique o checkout atual, as dependências, os scripts e as ferramentas que realmente estão disponíveis. Não assuma que Blender, browser ou Playwright funcionam sem testar.
>
> Quero que implemente um protótipo isolado da Hero Section, em /lab/hero, usando Tailwind CSS e componentes limpos. Não substitua a homepage atual, não migre os outros componentes, não faça redesign completo e não avance para a próxima fase. O protótipo deve ter uma composição editorial original, tipografia impactante, copy de trabalho, CTA funcional, e uma interpretação 3D fiel ao logótipo atualizado em public/brand/reino-web-logo.svg. Não utilize uma coroa, uma letra R genérica ou uma torre pronta como substituição.
>
> Se Blender estiver disponível, crie o modelo usando um pipeline reproduzível, com contornos fechados fiéis ao SVG, grupos nomeados, duas opções de acabamento, renders frontal/3-4, fonte editável, export GLB e poster. Valide o GLB no browser com a iluminação web; caso Blender esteja indisponível, explique a alternativa e o que não foi validado. Construa a montagem, resposta subtil ao cursor e transição de scroll conforme MOTION_GUIDELINES.md, sem scroll bloqueado. Preserve texto/CTA imediatamente acessíveis e fallback estático com prefers-reduced-motion.
>
> Use as referências para estudar qualidade, composição e técnica; não copie o design, os assets ou a identidade de terceiros. Compare desktop/mobile, inspecione visualmente e refine até atingir um resultado premium, não apenas uma demo que compila. Execute testes possíveis, capture evidências reais e documente em docs/PROGRESS.md a diferença entre verificado, proposto e pendente. Se algum teste ou referência não estiver acessível, diga claramente.
>
> Ao terminar, apresente os ficheiros alterados, como executar/testar o protótipo, screenshots/renders, comparação de materiais, testes e limitações e recomendações. Pare para a minha aprovação visual. Não faça commit, push, merge, delete de dados ou deploy sem autorização.

## Prompts curtos para sessões posteriores (somente após checkpoint)
- "Leia AGENTS.md e docs/PROGRESS.md, revalide git status e implemente apenas a Fase 2. Preserve o protótipo aprovado e o comportamento atual. Apresente evidências e pare."
- "Implemente somente [secção] da Fase 3, respeitando o design system aprovado. Teste desktop/mobile, fallback e teclado. Não mude outras secções sem necessidade."
- "Execute a Fase 4, sem inventar métricas ou estudos. Aponte material que falta para os cases."
- "Execute a Fase 5, compare com baseline e feche regressões do escopo. Não publique. Entregue checklist com PASS/FAIL/NÃO EXECUTADO e evidências."
