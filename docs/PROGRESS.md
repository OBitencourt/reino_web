# Reino Web 2.0 · 19 de dezembro de 2026

## Preparação para produção · 19 de dezembro

**O redesign completo está na branch local `redesign/reino-web-v2`.** Falta publicar as correções com o redesign, integrar em `master` e validar o novo deployment. [Procedimento de publicação](../README.md#publicar-na-vercel). Nenhum commit, push, merge ou deploy foi executado nesta ronda.

### Git e deployment

- À partida, `master` local e remota coincidiam em `315e7dc66948dc32cf7a6e6dec78fc8c103996d8`. O [PR #2](https://github.com/OBitencourt/reino_web/pull/2) integrou `c57feb7` sobre `1749835` às 23h49 UTC de 18 de dezembro. As árvores do merge e de `c57feb7` têm o mesmo identificador Git, `5b9cfe23f66d9fd15d67e37b8dc3523c0f06be7d`. A integração reproduziu o protótipo enviado.
- `b9477df63651771bf3b6d3d75bb804570ebc12e5`, criado às 23h43 UTC, ficou um commit à frente de `origin/redesign/reino-web-v2`. Contém a migração da fase 2, a homepage da fase 3 e o último polimento. A diferença para a master abrange 85 ficheiros. Trocar de branch e atualizar a master deixou esse commit na branch local. Limpar a cache de um deployment antigo não o inclui.
- O [estado publicado pela Vercel no GitHub](https://api.github.com/repos/OBitencourt/reino_web/commits/315e7dc66948dc32cf7a6e6dec78fc8c103996d8/status) assinala falha no [deployment de produção](https://vercel.com/obitencourts-projects/reino-web/3cm3epbUoajWCiR53Bdc9aBBpQns) às 23h50 UTC. O disparo automático funcionou. Dos três registos de produção consultados, o sucesso mais recente era `d653eb4` de 13 de novembro de 2025. Não foi verificado qual o deployment associado ao domínio.
- O [boletim da Vercel](https://vercel.com/kb/bulletin/react2shell) documenta o bloqueio de versões vulneráveis. É a explicação provável para a falha apesar da compilação bem-sucedida. A mensagem final dos logs privados e as definições do painel não estavam acessíveis. A branch automática `22bff15` parte de `1749835` e propõe apenas Next 15.3.8 nos manifestos. Essa versão ainda é afetada por avisos posteriores.

### Segurança e compatibilidade

| Pacote | Instalado antes do ajuste | Validado |
| --- | --- | --- |
| Next.js e eslint-config-next | 15.3.2 | 15.5.31 |
| React e React DOM | 19.1.0 | 19.3.1 |
| React Three Fiber | 9.1.2 | 9.8.2 |
| Tailwind CSS e @tailwindcss/postcss | 4.1.7 | 4.3.5 |
| PostCSS do Next | 8.4.31 | 8.5.35 |
| sharp | 0.34.1 | 0.35.6 |
| TypeScript | 5.8.3 | 5.9.3 |
| ESLint | 9.27.0 | 9.39.5 |

O [aviso do App Router](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g) e o [aviso de otimização de imagens](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28) de 15 de dezembro indicam 15.5.31 como correção da série 15. O [aviso de React Server Components](https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3) inclui a correção 19.3.1 nos pacotes de servidor. Foi atualizado também o Next, que integra o código RSC.

Fiber 9.8.2 aceita React 19.3 e Three ≥ 0.156. Mantive Three 0.177.0, GSAP e ScrollTrigger 3.13.0, Lenis 1.3.32 e EmailJS 4.4.1. O Next fixa PostCSS 8.4.31, pelo que o `override` se limita ao PostCSS do Next. Rever ao atualizar o framework. O lockfile inclui os binários opcionais para Linux x64. Não foi usado `--force`.

No lockfile do redesign, `npm audit` passou de 16 ocorrências (3 críticas, 9 altas, 3 moderadas e 1 baixa) para zero. `npm audit --omit=dev` também terminou a zero. `npm ci`, `npm ls` das dependências verificadas, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `git diff --check` passaram em Windows com Node 26.13.0 e npm 11.20.0. O lint usa a CLI do ESLint em app e src. O npm avisa que o ESLint 9 está fora de suporte. É a última major aceite por eslint-config-next 15.5.31. O Node emitiu o aviso experimental de localStorage durante a renderização estática.

### Comparação com o último polimento

Repeti a instalação, tipos, lint e build numa pasta temporária com os ficheiros rastreados e as correções, sem copiar `.next`, `node_modules`, `.env` ou capturas locais. O Next detetou também o lockfile da pasta de QA acima dessa cópia. O aviso não apareceu na raiz do repositório. As duas compilações produziram os mesmos valores de First Load JS e CSS com hashes idênticos.

| Indicador | Protótipo em master | Último polimento | Build corrigido |
| --- | ---: | ---: | ---: |
| First Load JS de / | 162 kB | 116 kB | 118 kB |
| Next.js | 15.3.2 | 15.3.2 | 15.5.31 |
| /lab/hero | presente | presente | 404 |

O build atual gerou páginas estáticas para `/` e `/portfolio` (111 kB na segunda), com 103 kB partilhados. A diferença de 2 kB na raiz foi medida após a atualização das dependências. Na comparação com a cópia local do polimento em `%TEMP%/reino-qa/polished`, 62 dos 63 ficheiros de app, src e public coincidem após normalizar fins de linha. A única remoção é a página experimental. O HTML compilado inclui os títulos das secções, Flux e Shard. O gerador do poster passou a usar `/` na porta 3197. A saída em pasta temporária tem o mesmo SHA-256 do WebP aprovado.

| Medição no Chrome | 1440 anterior | 1440 atual | 390 anterior | 390 atual |
| --- | ---: | ---: | ---: | ---: |
| Transferência inicial, bytes | 804 401 | 813 924 | 373 756 | 375 385 |
| Transferência total, bytes | 840 988 | 850 513 | 391 860 | 393 489 |
| JS inicial, bytes | 418 549 | 427 944 | 120 006 | 121 537 |
| GLB total, bytes | 84 806 | 84 806 | 0 | 0 |
| LCP inicial, ms | 84 | 84 | 80 | 80 |
| CLS inicial | 0,0010 | 0,0010 | 0,0013 | 0,0013 |

Mesmo ensaio local do polimento, Chrome 158 headless, três contextos por dimensão, sem limitação de rede. Medianas iniciais aos 2,5 s, com o HTML incluído na transferência. Total após descodificar as imagens e visitar o Sobre. O First Load JS do Next exclui a cena carregada dinamicamente. O LCP desktop variou de 80 a 492 ms. São dados de laboratório com GPU por software.

### Verificação visual

Playwright e Chrome em 320×640, 390×844, 768×1024, 1024×768, 1440×900 e 1920×1080. Sem overflow horizontal observado. Confirmei as duas cenas 3D e Lenis no desktop, movimento da sequência do Processo, poster em touch, movimento reduzido e ausência de WebGL. Sem WebGL, o scroll suave continua disponível para apontador preciso. Sem JavaScript, o conteúdo e os contactos diretos permanecem. Em 390 e 1440 testei foco, teclado, âncoras, regresso do portfólio, serviços e formulário. Menu móvel com Escape em 390. Erro e sucesso EmailJS intercetados localmente, sem envio real. Nenhum erro inesperado de página, consola ou HTTP na repetição final. Faltam dispositivos físicos, outros motores e validação no domínio.

[Hero desktop](evidence/production/hero-normal-1440.jpg) · [Hero mobile](evidence/production/hero-normal-390.jpg) · [Processo](evidence/production/process-1440.jpg) · [Sobre](evidence/production/studio-1440.jpg) · [Portfólio](evidence/production/portfolio-390.jpg) · [Página com movimento reduzido](evidence/production/full-reduced-1440.jpg)

As capturas de revisão são locais e ignoradas pelo Git. O [inventário de arquivo](MERGE_PREPARATION.md) e as entradas abaixo são históricos. As instruções antigas de acesso ao laboratório deixaram de se aplicar.

## Fase 0 · Observado e testado

Checkout limpo em `redesign/reino-web-v2`, a acompanhar a branch homónima de origin. Li AGENTS e os quatro documentos. Next 15.3.2 App Router, React 19.1, TypeScript 5.8.3 estrito, Tailwind 4.1.7 via PostCSS, Motion 12.23.12, styled-components 6.1.18 com compiler e registry. Página inicial client, portfólio com quatro projetos, EmailJS 4.4.1 em Contact. Mantive os componentes e dados existentes. Sem envio de email.

Windows, Node 26.13.0 e npm 11.20.0. O primeiro npm ci encontrou EACCES na rede do sandbox. Com acesso à rede, `npm ci --no-audit --no-fund`, `npx tsc --noEmit`, `npm run lint` e `npm run build` passaram. Avisos de scripts de instalação do npm, module.register e localStorage no Node. First Load JS de 162 kB em / e 108 kB em /portfolio.

Chrome 158.0.8127.110 com WebGL2 e Edge presentes. Usei Chrome headless via playwright-core temporário. Blender ausente no PATH e nas instalações pesquisadas, alias Python do Windows falhou. Com autorização, descarreguei o [Blender portátil oficial](https://download.blender.org/release/Blender4.3/) em %TEMP%/reino-qa, conferi SHA-256 e executei a versão 4.3.2, Python 3.11.9 e verificação do exportador glTF. Sem instalação global.

| Produção local | Desktop | Mobile | scrollWidth |
| --- | --- | --- | --- |
| / | [1440](evidence/baseline-home-1440.jpg) | [390](evidence/baseline-home-390.jpg) | 1656 e 560 px |
| /portfolio | [1440](evidence/baseline-portfolio-1440.jpg) | [390](evidence/baseline-portfolio-390.jpg) | 1440 e 390 px |

Sem erros de consola ou HTTP nessas capturas. No código confirmei bloqueio do scroll por 3 s, destino home ausente, --foreground indefinido, lang=en, controlos div, Contact/Toasty em JS e PNG Vault de 5 003 980 bytes. Correções reservadas às fases posteriores.

### Referências observadas em Chrome a 1440 e 390 px

| Site | Observação | Aplicação e risco |
| --- | --- | --- |
| [Studio Freight](https://studiofreight.com/) | Miniaturas contornam uma frase central e passam a três colunas | Preservar espaço negativo. Muitas imagens teriam custo de rede. |
| [14islands](https://14islands.com/) | Frase ampla à esquerda, objeto colorido abaixo, menu compacto no telefone | Separar texto e objeto no telefone. Evitar empurrar a ação para baixo. |
| [Locomotive](https://locomotive.ca/) | Imagem ocupa o ecrã, texto sobreposto perto da base | Reaproveitar escala, reservar contraste para a leitura. |
| [Active Theory](https://activetheory.net/) | Detalhes azuis centrais sobre preto, ainda pequenos em mobile | Luz de recorte localizada. Evitar depender da cena para ler a oferta. |
| [Lusion](https://lusion.co/) | Capturas ainda no carregamento a 95 e 98 | Não avaliei os materiais. Mostrar poster logo no HTML. |
| [Codrops](https://tympanus.net/codrops/) | Várias colunas passam a uma com imagem dominante | Reordenar por largura e limitar o peso visual. |

Amostras pontuais, sem reutilização de imagens ou código. Não avaliei os estudos individuais nem toda a navegação.

## Fase 1 · Protótipo para revisão visual

[Desktop](evidence/hero-1440.png) · [Mobile](evidence/hero-390.png) · [Tablet](evidence/hero-768.png) · [Ecrã largo](evidence/hero-1920.png)

Em [app/lab/hero/page.tsx](../app/lab/hero/page.tsx), o conteúdo é HTML de servidor com Tailwind v4 e metadados noindex, nofollow. Nenhum link público aponta para o laboratório. A página herda o layout, o registry e as fontes existentes. O invólucro tem lang=pt-PT, o html global continua em inglês. Mantive a frase de trabalho em três linhas, uma margem clara entre texto e peça e os dois destinos comerciais antes da cena no telefone. As elipses finas prolongam a curva do R. A secção curta com a imagem de Flux já existente serve para testar a saída para o portfólio.

### Escultura

| Opção | Frontal | Três quartos | Leitura |
| --- | --- | --- | --- |
| A · alumínio anodizado e prata | [Frente A](evidence/A-front.png) | [Volume A](evidence/A-three-quarter.png) | A luz nos biséis e o contraste entre frente e laterais tornam a profundidade mais visível. Escolha provisória para a web. |
| B · acetinado e cerâmica | [Frente B](evidence/B-front.png) | [Volume B](evidence/B-three-quarter.png) | Brancos mais constantes e transições suaves, com menor separação das faces. |

- O [gerador](../scripts/blender/build_reino_logo.py) lê o [SVG intacto](../public/brand/reino-web-logo.svg). Expande os traços, amostra Béziers cúbicas, une as peças de cada cor e recorta a junta no pescoço da perna. Escreve uma [cópia técnica](../assets/3d-source/outlines.svg) sem filtro. É específico dos comandos e da ordem de elementos deste SVG.
- Blender 4.3.2, Cycles, 12 amostras com denoise, câmara ortográfica, luzes de área e ruído procedural. As curvas convertidas automaticamente deixaram riscos na face do R. Substituí a triangulação inicial por extrusão direta dos contornos com BMesh e corrigi a orientação da câmara. Verifiquei arestas manifold antes dos modificadores, recalculei normais e usei bevel de 0,058 com cinco segmentos. [Fonte editável](../assets/3d-source/reino-logo.blend) com os dois pares de materiais. O aviso de cache de extensões do Blender em AppData não impediu a geração.
- [Comparação frontal](evidence/overlay.png) entre o alfa do SVG rasterizado a 560 × 661 e o render A centrado a 840 × 840. Cinza partilhado, vermelho só no SVG e azul só no render. Interseção sobre união aproximada de 98,6% (194 643 / 197 367 píxeis, alfa >127 e máximo RGB >45). Arestas arredondadas, luz e alinhamento subpíxel afetam a medição.
- [GLB](../public/models/reino-logo.glb) de 143 980 bytes com Rook, RUpper e RLeg, pivôs centrais e materiais A, sem câmaras ou luzes. Sem necessidade de Draco. Reaberto com GLTFLoader no Chrome. O [shader](../src/scenes/reino-logo/studio.ts) recria painéis de luz em espaço de vista, reflexo de recorte e granulado local. É uma interpretação em tempo real da opção A. A luz não é idêntica ao Cycles. Limitei reflexos nas faces largas após observar a torre demasiado clara com o cursor no CTA.
- [Poster](../public/images/reino-logo-poster.webp) WebP transparente de 1123 × 1123, 159 626 bytes, extraído do próprio Canvas em pose de repouso. As elipses e a luz de fundo são comuns aos dois modos.

### Tipografia e interação

A proposta é [Space Grotesk + Manrope](evidence/hero-1440.png). A construção do g e os terminais retos dialogam com a geometria do símbolo. [Manrope + Geist](evidence/manrope-geist.png) ficou mais leve e [Syne + Manrope](evidence/syne-manrope.png) mais larga e geométrica. As duas variantes são testes no Chrome com o mesmo enquadramento estático. Só acrescentei Space Grotesk via next/font à rota. Manrope já existia. Fontes sob SIL OFL 1.1, Google Fonts e, apenas nas provas, Fontsource Variable Syne e Geist. Sem imagens ou modelos externos.

- [Artwork](../src/scenes/reino-logo/Artwork.tsx) mantém o poster e carrega a [cena](../src/scenes/reino-logo/Scene.tsx) por importação dinâmica se houver WebGL2, apontador fino e movimento permitido. Também prefere o poster quando o browser sinaliza poupança de dados ou até 2 GB de memória. A imagem permanece disponível com erro de carregamento ou perda de contexto.
- [Movimento](../src/scenes/reino-logo/motion.ts) abre a peça a partir do poster e volta a montá-la em cerca de 1,52 s. O botão circular repete a sequência. Inclinação amortecida, rotação e dissolução reversíveis por ScrollTrigger. Scroll nativo sem bloqueio, sem pin. Entrada editorial curta em CSS. Renderização a pedido, DPR entre 1 e 1,5, pausa por visibilidade e limpeza de listeners, timelines, geometria e materiais.
- Evidências de [montagem](evidence/assembly.png), [cursor](evidence/cursor.png), [scroll](evidence/scroll.png), [saída](evidence/exit.png), [foco](evidence/focus.png), [hover](evidence/hover.png) e [menu](evidence/menu.png). Na revisão ajustei o tracking, altura da cena, separação das peças, tamanho do menu e cabeçalho a 320 px.
- Dependências isoladas ao laboratório em package.json e package-lock.json. Confirmei no npm que @react-three/fiber 9.1.2 aceita React e React DOM ^19 e Three >=0.156. Usei Three 0.177.0 e @types/three correspondente para GLB e shader, R3F para Canvas e GSAP 3.13.0 para timeline e scroll. Mantive Next, React, Tailwind e o legado sem migração.

### Verificação local

`npm ci --no-fund --no-audit` com o lockfile atualizado, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `git diff --check` passaram. O build estático do laboratório indica 112 kB de First Load JS, sem incluir a cena dinâmica. / e /portfolio mantiveram os valores da fase 0. O primeiro arranque de desenvolvimento registou um 404 do poster ainda por gerar. Nos testes normais da versão de produção não observei erros de consola ou HTTP.

| Janela e captura | Cena | LCP local | CLS | Recursos transferidos |
| --- | --- | --- | --- | --- |
| [320 × 640](evidence/hero-320.png) | Poster | 44 ms | 0,0013 | 418 kB |
| [360 × 740](evidence/hero-360.png) | Poster | 68 ms | 0 | 418 kB |
| [390 × 844](evidence/hero-390.png) | Poster | 80 ms | 0,0013 | 418 kB |
| [768 × 1024](evidence/hero-768.png) | Poster | 88 ms | 0,0018 | 430 kB |
| [1024 × 768](evidence/hero-1024.png) | WebGL | 52 ms | 0,0010 | 799 kB |
| [1280 × 720](evidence/hero-1280.png) | WebGL | 48 ms | 0,0012 | 799 kB |
| [1440 × 900](evidence/hero-1440.png) | WebGL | 464 ms | 0 | 799 kB |
| [1920 × 1080](evidence/hero-1920.png) | WebGL | 52 ms | 0,0008 | 818 kB |

Os recursos com .js no URL somaram cerca de 462 kB com cena e 174 kB em touch. O GLB representou 84,8 kB transferidos com compressão HTTP e zero pedidos em touch.

Chrome headless, Playwright Core 1.66.1, localhost, sem limitação de rede ou CPU. Amostras do PerformanceObserver por janela, incluindo custos de cache e aquecimento diferentes. Transferência de recursos via Resource Timing, sem o HTML. WebGL de teste com SwiftShader permitido. O contador de drawElements estabilizou em repouso durante uma amostra de 500 ms. Nenhuma promessa de FPS, INP ou Core Web Vitals em produção.

- Em todos os tamanhos, scrollWidth igual à janela. Testei roda para baixo e para cima, repetição, movimento do rato, âncora Descer, skip link, sequência de Tab, Enter no menu, primeiro link e Escape a devolver foco ao botão. As rotas /portfolio, /#services, /#about e /#contact abriram os destinos reais. O botão Voltar após o contacto repôs o laboratório com um Canvas. O contacto legado ainda exige deslocamento para ver a parte inferior do formulário e herda o bloqueio inicial de 3 s.
- [Sem JavaScript](evidence/nojs.png), [movimento reduzido](evidence/reduced.png) e [WebGL indisponível](evidence/nowebgl.png) mantiveram poster e CTA sem pedir GLB. Na última execução sem JS e com movimento reduzido as capturas foram idênticas. A versão sem WebGL diferiu em um píxel de 1 296 000. A mudança em tempo real desmontou e voltou a montar o Canvas. Simulei 404 do GLB (erro HTTP esperado), perda de contexto e [pedido atrasado com scroll](evidence/slow.png). O CTA permaneceu disponível antes de libertar o pedido.
- axe-core 4.14.1 sem violações nos conjuntos WCAG 2 A/AA, 2.1 A/AA e 2.2 AA em 1440 e 390. Contrastes calculados com cores sólidas de 5,53 para 1 no CTA, 6,96 para 1 no hover, 9,93 para 1 na descrição e 7,99 para 1 no foco contra o fundo base. Falta auditoria manual completa, leitor de ecrã, Safari, Firefox e aparelhos físicos.
- Reabri as rotas legadas. Conferi os quatro títulos do portfólio, [serviços](evidence/legacy-services.jpg) e [contacto](evidence/legacy-contact.jpg). Testei duas submissões simuladas via Playwright com pedidos externos intercetados. Sucesso 200 limpou campos e mostrou confirmação. Erro 400 manteve a mensagem e mostrou aviso. Nenhum envio real.

### Reproduzir

Na raiz, usar `npm ci` se necessário e `npm run dev`. Abrir [o laboratório](http://localhost:3000/lab/hero). O build precisa de acesso às fontes. Para reproduzir as capturas sem o indicador de desenvolvimento, executar `npm run build` e `npm run start -- -H 127.0.0.1 -p 3197`. Em [produção local](http://127.0.0.1:3197/lab/hero), mover o cursor, repetir a montagem e fazer scroll nos dois sentidos. Ativar movimento reduzido nas ferramentas do browser para ver o poster.

Para regenerar os assets, ajustar o caminho do Blender portátil se necessário. Os comandos seguintes reescrevem apenas os resultados gerados e usam ferramentas temporárias. Executar o poster com o servidor local na porta 3197, Chrome com WebGL2 e movimento permitido.

```powershell
$qa = "$env:TEMP/reino-qa"
$blender = "$qa/blender-4.3.2-windows-x64"
& "$blender/4.3/python/bin/python.exe" -m pip install --only-binary=:all: --no-deps --target "$qa/geometry" shapely==2.0.7
& "$blender/blender.exe" -b --factory-startup --python-exit-code 1 --python scripts/blender/build_reino_logo.py -- "$qa/geometry"
npm install --prefix $qa playwright-core@1.66.1
$env:NODE_PATH = "$qa/node_modules"
node scripts/blender/poster.mjs
```

O [script de poster](../scripts/blender/poster.mjs) usa sharp disponível no lockfile. Os testes exploratórios Playwright e as alternativas de fontes foram executados fora da aplicação. Os ficheiros de evidência ficam em docs/evidence e não são publicados em public.

### Próximo checkpoint

Aguardar Arthur para escolher acabamento, pose, tipografia, texto PT-PT, composição e movimento. Confirmar experiência em GPU real e touch. Manter /lab/hero fora da navegação e retirar ou desativar antes de lançamento. Fase 2 pendente de autorização. Sem commit, push, merge ou deploy. Sugestão de commit para depois da aprovação — `feat: prototype hero and brand sculpture`.


## 18 de dezembro · Aprovação do protótipo

Arthur aprovou as fases 0 e 1, incluindo o acabamento A, a escultura, montagem, cursor, scroll, composição, Space Grotesk com Manrope, direção Editorial & Imersivo e português europeu. Autorizou as fases 2 e 3 por ordem, com validação intermédia. Retomei a branch limpa em c57feb7. Reli os cinco documentos e este registo, conferi Node, npm, Playwright, Chrome e Blender portátil.

## Fase 2 · Migração validada antes do redesign

- Removi styled-components, compilador, registry, folhas de estilos em TS, wrappers de animação e os pacotes Motion e Axios sem consumidores. Usei npm uninstall, atualizei o lockfile, mantive as versões de React, Next e Tailwind e não adicionei bibliotecas. O primeiro npm ci encontrou EPERM na DLL de lightningcss. Repeti após a libertação do ficheiro e instalou 355 pacotes. Pesquisa em app, src e manifestos sem referências ativas.
- Apliquei os tokens Tailwind v4 e as duas fontes no layout global em pt-PT. Retirei o bloqueio de scroll e os posicionamentos que provocavam overflow. Páginas de servidor, navegação sem router.push, destino #home, skip link, foco e menu popover com fecho por Escape e por seleção. Mantive a rota do laboratório.
- Substituí o Contact e o Toasty em JS por uma secção de servidor e um formulário TypeScript com feedback persistente em role=status. Preservei serviço, template, chave pública, campos, destinatário, telefone e email. Validação nativa, bloqueio durante o pedido, retenção em erro e limpeza em sucesso. Sem pedidos reais.
- Portfólio agora com links semânticos, categorias sem botões falsos, descrições traduzidas e imagens dimensionadas. Mantive os quatro projetos, IDs, categorias, imagens de origem e seis URLs. Sem cases ou páginas novas.
- `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `git diff --check` passaram. Avisos do npm sobre scripts, do Node sobre module.register e localStorage e do Git sobre LF/CRLF. First Load JS da página inicial de transição passou de 162 para 112 kB. Portfólio 110 kB e laboratório 112 kB.

| Chrome em produção local | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| Página inicial intermédia | [Desktop](evidence/phase2/home-1440.jpg) | [Mobile](evidence/phase2/home-390.jpg) |
| Portfólio | [Desktop](evidence/phase2/portfolio-1440.jpg) | [Mobile](evidence/phase2/portfolio-390.jpg) |
| Hero aprovada | [Desktop](evidence/phase2/lab-1440.jpg) | [Mobile](evidence/phase2/lab-390.jpg) |

Antes de iniciar a fase 3, conferi os screenshots e testei HTTP 200, pt-PT, um h1, ausência de overflow horizontal, skip link, Tab, Enter, Escape, âncoras de serviços e contacto, portfólio com quatro artigos e seis links externos. Formulário vazio bloqueado, submissão concorrente impedida, resposta 400 simulada manteve os valores e 200 simulada limpou os campos. Apenas o erro HTTP deliberado na consola. As imagens desta tabela documentam o estado intermédio.

## Fase 3 · Homepage para aprovação visual

[Homepage completa em desktop](evidence/phase3/full-1440.jpg) · [Tablet](evidence/phase3/full-768.jpg) · [Mobile](evidence/phase3/full-390.jpg) · [Ecrã largo](evidence/phase3/full-1920.jpg)

### Capturas por secção em produção local

| Secção | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Hero | [1440](evidence/phase3/hero-1440.jpg) | [768](evidence/phase3/hero-768.jpg) | [390](evidence/phase3/hero-390.jpg) |
| Projetos | [1440](evidence/phase3/projetos-1440.jpg) | [768](evidence/phase3/projetos-768.jpg) | [390](evidence/phase3/projetos-390.jpg) |
| Serviços | [1440](evidence/phase3/services-1440.jpg) | [768](evidence/phase3/services-768.jpg) | [390](evidence/phase3/services-390.jpg) |
| Processo | [1440](evidence/phase3/process-1440.jpg) | [768](evidence/phase3/process-768.jpg) | [390](evidence/phase3/process-390.jpg) |
| Sobre | [1440](evidence/phase3/about-1440.jpg) | [768](evidence/phase3/about-768.jpg) | [390](evidence/phase3/about-390.jpg) |
| Contacto | [1440](evidence/phase3/contact-1440.jpg) | [768](evidence/phase3/contact-768.jpg) | [390](evidence/phase3/contact-390.jpg) |
| Rodapé | [1440](evidence/phase3/footer-1440.jpg) | [768](evidence/phase3/footer-768.jpg) | [390](evidence/phase3/footer-390.jpg) |
| Destino do CTA | [1440](evidence/phase3/cta-1440.jpg) | [768](evidence/phase3/cta-768.jpg) | [390](evidence/phase3/cta-390.jpg) |

### Decisões e implementação

- [Página principal](../app/page.tsx) composta no servidor. A [Hero](../src/sections/Home/index.tsx) e o cabeçalho são partilhados com /lab/hero. Os destinos de Projetos na homepage são locais. No laboratório continuam a apontar para o portfólio. O SVG, GLB, poster e código em src/scenes/reino-logo permaneceram intactos, confirmado com git diff. Mantive o laboratório em noindex, nofollow e fora da navegação pública.
- [Projetos](../src/sections/Projects.tsx) usa a [mesma fonte de dados do portfólio](../app/portfolio/projects.ts) e compõe duas filas de larguras alternadas. A imagem e o título abrem o design no Dribbble. Flux e Vault mantêm também a ligação ao código. Shard é identificado como conceito. Comparei IDs, caminhos das imagens e URLs com o checkout inicial. Os 14 valores coincidem. Sem classificações de cliente, resultados ou demos inventadas. Não criei páginas individuais, showreel ou projetos adicionais.
- [Serviços](../src/sections/Services/index.tsx) usa details e summary nativos para explorar quatro serviços. O primeiro abre por defeito e os restantes podem ser comparados sem fechar o anterior. [Exemplo desktop](evidence/phase3/creative-1440.jpg) e [mobile](evidence/phase3/creative-390.jpg).
- [Processo](../src/sections/Process.tsx) introduz uma pausa de fundo claro entre os dois momentos tridimensionais. Quatro ilustrações vetoriais originais passam da sobreposição de círculos à abertura de uma sequência de elipses. Revisei as amostras locais de Studio Freight, Locomotive e 14islands da fase 0 para a escala de imagem, os intervalos e a reorganização em mobile. Nenhum recurso foi importado dessas páginas.
- [Sobre](../src/sections/About/index.tsx) apresenta a relação direta com o estúdio e uma nova composição feita no Blender com 31 lâminas da curva RUpper, rodadas 5,8 graus entre si. Mantive o par anodizado/prata. [Render](../assets/3d-source/studio.png), [fonte Blender](../assets/3d-source/studio.blend), [gerador](../scripts/blender/build_studio.py) e [WebP de 161 998 bytes](../public/images/reino-studio.webp). A página entrega variantes responsivas com next/image. A segunda escultura é uma imagem com movimento CSS subtil. Só a Hero usa WebGL.
- [Contacto](../src/sections/Contact/index.tsx) fecha a página com a cor da marca e linhas que retomam as órbitas. O [formulário](../src/sections/Contact/ContactForm.tsx) conserva os três campos e os estados de envio. Os links de telefone e email funcionam sem JavaScript. O [rodapé](../src/components/Footer.tsx) reúne os atalhos e a assinatura tipográfica.
- O [módulo de motion](../src/sections/motion.module.css) isola a máscara das imagens de projeto, o desenho das linhas, o movimento da escultura e a entrada da assinatura. Usa as timelines de vista nativas quando disponíveis e respeita a redução de movimento. A expansão suave dos serviços é progressiva. Layout e interação de base em Tailwind v4 e HTML. Não há segundo motor de scroll nem dependências adicionais.

### Iteração no browser

Inspecionei as secções em Chrome durante o desenvolvimento e de novo em produção local. Ajustei o espaçamento da assinatura, a densidade do processo no telefone, o contraste das órbitas do contacto e os intervalos dos serviços. Corrigi um breakpoint que mostrava o processo em duas colunas a 1440 px. O processo final tem quatro colunas a partir de 1280 px, duas em larguras intermédias e uma abaixo de 640 px. Em 390 × 844 o botão Enviar ficava parcialmente fora da janela depois da navegação pela Hero. Reduzi margens, espaçamento entre campos e altura inicial da mensagem. Na captura final o botão termina a 764 px do topo.

[Montagem](evidence/phase3/assembly-1440.jpg) · [Cursor](evidence/phase3/cursor-1440.jpg) · [Saída por scroll](evidence/phase3/scroll-1440.jpg) · [Foco](evidence/phase3/focus-1440.jpg) · [Hover](evidence/phase3/hover-1440.jpg) · [Menu](evidence/phase3/menu-390.jpg)

### Medições da última execução

| Janela | LCP observado | CLS observado | Recursos iniciais |
| --- | --- | --- | --- |
| [320 × 640](evidence/phase3/full-320.jpg) | 88 ms | 0,0013 | 362 kB |
| [360 × 800](evidence/phase3/full-360.jpg) | 112 ms | 0,0013 | 367 kB |
| [390 × 844](evidence/phase3/full-390.jpg) | 72 ms | 0,0013 | 367 kB |
| [768 × 1024](evidence/phase3/full-768.jpg) | 80 ms | 0,0018 | 403 kB |
| [1024 × 768](evidence/phase3/full-1024.jpg) | 60 ms | 0,0010 | 776 kB |
| [1280 × 720](evidence/phase3/full-1280.jpg) | 64 ms | 0,0012 | 821 kB |
| [1440 × 900](evidence/phase3/full-1440.jpg) | 500 ms | 0 | 821 kB |
| [1920 × 1080](evidence/phase3/full-1920.jpg) | 88 ms | 0,0008 | 871 kB |

Produção local em Chrome 158 headless com Playwright Core 1.66.1, SwiftShader permitido, sem simulação de latência. Uma amostra por tamanho, ordem e cache influenciam os tempos. Resource Timing sem HTML, antes de forçar o carregamento das imagens inferiores para capturar a página completa. As capturas usaram touch em larguras abaixo de 1000 px. A aplicação decide pelo tipo de apontador, capacidade e preferências do browser. Nenhuma das oito janelas teve scroll horizontal da página. Os halos decorativos estão recortados dentro das respetivas secções. O indicador First Load JS do Next foi 115 kB em /, 110 kB em /portfolio e 113 kB em /lab/hero. O valor inicial da homepage anterior à migração era 162 kB. O indicador não inclui o carregamento dinâmico da cena.

### Testes, problemas e limites

- Passaram `npx tsc --noEmit`, `npm run lint`, `npm run build` e `git diff --check`. Um build incremental falhou com ENOENT no ficheiro de rastreio de favicon.ico. Guardei a pasta gerada .next em %TEMP%/reino-qa/phase3-build-cache. A compilação limpa gerou o ficheiro em falta e repeti as verificações e capturas. Permanecem avisos do Node referidos na fase 2. Em desenvolvimento, a captura que forçou as imagens inferiores a carregar provocou um aviso de prioridade do Next para a imagem de Sobre. Mantive o carregamento diferido por estar várias secções abaixo da Hero.
- As três rotas devolveram 200 em mobile e desktop. Verifiquei título principal único, idioma, navegação por Tab, link para saltar conteúdo, Enter, Espaço, menu, Escape e restauro de foco, saída do menu por Tab, ida e regresso ao portfólio, âncoras de projetos, serviços, contacto e topo. Os quatro detalhes de serviços abrem e fecham por teclado. A roda do rato moveu a página para 478 px e de volta ao início, com a opacidade da arte a regressar a 1.
- axe-core 4.14.1 sem violações nos conjuntos WCAG 2 A/AA, 2.1 A/AA e 2.2 AA na homepage inicial a 320, 390, 768, 1440 e 1920 px. Falta avaliação manual completa com leitor de ecrã, aparelhos reais e outros motores de browser. Não medi INP de campo, FPS em GPU real ou Core Web Vitals de produção.
- [Sem JavaScript](evidence/phase3/nojs.jpg), [WebGL ausente](evidence/phase3/nowebgl.jpg), [movimento reduzido](evidence/phase3/reduced.jpg) e [GLB atrasado com scroll](evidence/phase3/slow.jpg). Nos três primeiros casos não houve pedido do GLB. Verifiquei a troca de preferência em tempo real, o regresso do Canvas, o fallback após perda de contexto e o erro 404 simulado. Com JavaScript desativado, as seis secções, serviços, email e telefone continuam disponíveis. O formulário EmailJS requer JavaScript.
- Testei o formulário com pedidos intercetados localmente. Campos obrigatórios, email inválido, texto em branco, espera, tentativa duplicada, erro 400 com dados preservados e sucesso 200 com limpeza. [Erro desktop](evidence/phase3/error-1440.jpg) · [Erro mobile](evidence/phase3/error-390.jpg) · [Sucesso desktop](evidence/phase3/success-1440.jpg) · [Sucesso mobile](evidence/phase3/success-390.jpg). Não enviei emails reais nem confirmei a disponibilidade remota dos destinos externos. Os erros de rede 400 e 404 foram provocados nos testes. Não observei erros na navegação normal do build final.

### Revisão e reprodução

Servidor local de revisão em [127.0.0.1:3197](http://127.0.0.1:3197/). Na raiz, se necessário, executar `npm ci`, depois `npm run dev` e abrir [localhost:3000](http://localhost:3000/). Para rever o build sem o indicador de desenvolvimento, parar o servidor de desenvolvimento, executar `npm run build` e `npm run start -- -H 127.0.0.1 -p 3197`. O build precisa de acesso às fontes next/font. Os testes exploratórios foram executados com scripts temporários fora do projeto. O formulário da aplicação mantém o envio real ativo fora dos testes.

Para regenerar a escultura de Sobre, usar Blender 4.3.2 com a fonte aprovada em assets/3d-source/reino-logo.blend. Estes comandos reescrevem studio.blend, studio.png e o WebP derivado. O sharp está disponível no lockfile.

```powershell
$blender = "$env:TEMP/reino-qa/blender-4.3.2-windows-x64"
& "$blender/blender.exe" -b --factory-startup --python-exit-code 1 --python scripts/blender/build_studio.py
node -e "require('sharp')('assets/3d-source/studio.png').webp({quality:90}).toFile('public/images/reino-studio.webp')"
```

### Checkpoint de Arthur

Rever o ritmo entre projetos, serviços e processo, a escultura de Sobre, os textos e a facilidade de contacto. Aguardar aprovação visual da homepage. A fase 4 e os projetos comerciais ficam por iniciar. O laboratório deverá ser retirado ou desativado antes do lançamento. Nenhum commit, push, merge ou deploy executado. Sugestões de títulos se Arthur optar por guardar o trabalho — `refactor: migrate legacy styles to Tailwind` e `feat: rebuild homepage editorial layout`.

## Segunda ronda de polimento da fase 3

18 de dezembro de 2026 · Aguardar revisão visual de Arthur. A fase 4 continua por iniciar. Sem casos individuais, novos projetos, commits, push, merge ou deploy.

### Revisão visual

Abrir [o índice local](evidence/polish/index.html) no browser. Os ficheiros estão em `docs/evidence/polish` e ficam fora da aplicação pública. Quatro gravações do Chrome com Playwright e FFmpeg, sem áudio, com cerca de 10 a 13 segundos cada.

- [Hero, máscara e parallax dos projetos](evidence/polish/projects.webm)
- [Quatro serviços no desktop](evidence/polish/services.webm) e [por toque simulado](evidence/polish/mobile.webm)
- [Processo e escultura das 31 lâminas](evidence/polish/studio.webm)
- Homepage completa com movimento reduzido em [1440](evidence/polish/full-1440.jpg), [390](evidence/polish/full-390.jpg), [768](evidence/polish/full-768.jpg) e [1920](evidence/polish/full-1920.jpg). Este modo mostra todas as figuras na mesma captura. O índice inclui também as vistas de cada secção durante o scroll normal.
- [Galeria desktop](evidence/polish/portfolio-1440.jpg), [galeria mobile](evidence/polish/portfolio-390.jpg), [erro simulado](evidence/polish/error-390.jpg) e [sucesso simulado](evidence/polish/success-1440.jpg).

### Decisões e implementação

- Mantive a composição, os materiais e a animação aprovados da Hero, com a mesma fonte 3D e o mesmo poster. A dupla Space Grotesk e Manrope, o PT-PT e a base Tailwind v4 continuam em uso.
- `app/portfolio/projects.ts` contém apenas Flux e Shard. O estado tipado determina a legenda. Ambos são «Apenas design UX/UI». Uma alteração futura do estado de Flux depende de confirmação. Removi Vault e Boni da apresentação, mantendo os PNG de origem intactos. `src/sections/Projects.tsx` gera as duas galerias com os destinos Dribbble originais. A composição alterna a posição das legendas, abre uma máscara em degraus e desloca a imagem com o scroll. O título entra linha a linha na composição e o Contacto retoma o movimento na segunda linha. Sem links de código ou de demonstração.
- `src/sections/Services` mantém details e summary, com os quatro ícones locais e desenhos SVG próprios. A entrada na vista e a reabertura ativam as animações finitas através de IntersectionObserver. O cursor desenha uma interface, os sinais de código abrem uma janela e recebem a confirmação, os anéis montam um volume e três cartazes recebem camadas de ilustração. Conteúdo acessível por teclado, clique e toque.
- `Process.tsx` e `process.module.css` usam 19 contornos e quatro poses. A partir de 64 rem de largura e 36 rem de altura, com suporte para timelines de vista e movimento permitido, o gráfico acompanha a coluna de texto em posição sticky. As restantes composições mostram uma figura por etapa. Sem bloqueio ou avanço forçado.
- `src/scenes/studio` carrega perto do Sobre em dispositivos elegíveis. O modelo da Hero fornece RUpper. Uma única malha instanciada desenha as 31 lâminas com reflexos calculados no shader. A posição intermédia segue a distribuição de `scripts/blender/build_studio.py`, com cinco lâminas prateadas. A espessura é adaptada a partir da malha web e o bisel e a luz diferem ligeiramente do render Cycles. O contexto só redesenha quando muda a posição ou a dimensão, até 960 px por lado. O WebP original cobre touch, redução de movimento e falhas. Nenhuma alteração aos originais Blender.
- A única dependência nova desta ronda foi Lenis 1.3.32, fixado no package.json e lockfile após verificação de compatibilidade. O layout monta `src/components/motion/SmoothScroll.tsx` uma vez. Segui a [integração oficial com GSAP](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger). Um ticker converte segundos em ms, com autoRaf desligado, lagSmoothing(0), ScrollTrigger.update e lerp de 0,145. A janela continua a gerir o scroll. Fragmentos locais têm foco, histórico e interrupção por teclado. As mudanças de rota interrompem a inércia. Touch e movimento reduzido mantêm scroll nativo. A desmontagem remove listeners, ticker e controlador. A Hero continua a renderizar a pedido.
- Atualizei AGENTS e os quatro documentos de orientação. As instruções atuais prevalecem sobre o inventário original.

### Testes e correções

- As compilações de desenvolvimento e produção partilhavam .next. Uma execução recebeu HTTP 400 para os chunks substituídos e foi descartada. Repeti a validação de produção numa cópia temporária com as mesmas fontes, código, assets, package.json e lockfile. Confirmei a igualdade por hash de app, src, public e dos dois manifestos. Mantive o servidor de desenvolvimento na porta 3000.
- `npm ci --no-fund --no-audit`, `npx tsc --noEmit`, `npm run lint`, `npm run build` e `git diff --check` passaram. Mantêm-se os avisos do npm sobre scripts de instalação e do Node sobre module.register e localStorage, além da normalização de fins de linha pelo Git no Windows.
- Chrome 158 com Playwright temporário e WebGL via SwiftShader. Capturas em 320×640, 360×800, 390×844, 768×1024, 1024×768, 1280×720, 1440×900 e 1920×1080. Sem scroll horizontal da página. Corrigi títulos sobrepostos na grelha estática do Processo e letras cortadas na máscara do Contacto. Confirmei também larguras de títulos e apenas dois destinos Dribbble em ambas as rotas com movimento reduzido, incluindo 640 px.
- Inspecionei as gravações por amostragem de 16 instantes por vídeo e medi o movimento durante scroll real de roda no Chrome. Em três janelas de 2,1 s a 1440 px, observei 48 valores distintos da máscara, 75 transformações do primeiro contorno do Processo e 99 chamadas WebGL com as 31 instâncias no Sobre. Verifiquei os quatro vídeos e os links do índice local. Estes números caracterizam a execução de teste.
- Teclado, salto para conteúdo, abertura e fecho do menu, Escape, âncoras, Hero, repetição, cursor, scroll inverso, expansões com Enter e Espaço, contacto e regresso ao topo. Testei /, /portfolio e /lab/hero. Voltar de /portfolio restaurou a posição de Projetos com diferença de 0 px em 390, 768 e 1440. Testei também avançar e voltar entre fragmentos.
- O axe detetou inicialmente nomes acessíveis diferentes dos textos visíveis nos links de projeto. Separei as legendas e os links. Na repetição, zero violações nas regras WCAG A/AA selecionadas na Homepage em 320, 390, 768, 1440 e 1920 e nas duas rotas com movimento reduzido em 390 e 1440. Sem auditoria integral ou leitor de ecrã físico.
- Testei sem JS, sem WebGL, com GLB atrasado e indisponível, perda de contexto em cada cena e mudança de preferência em tempo real. O CTA e os posters permaneceram disponíveis. Com movimento reduzido, zero canvas e Lenis desligado. O 404 do modelo foi simulado. A perda forçada da Hero gerou um aviso do Three sobre a extensão de contexto. O poster regressou. Sem JS continuam disponíveis email e telefone.
- Formulário com EmailJS intercetado em 390 e 1440. Validação de vazio e dados inválidos, espera, prevenção de duplo envio, erro 400 simulado com retenção dos valores e sucesso com limpeza. Não foi enviado email real.

### Comparação de desempenho

Builds locais Next 15.3.2 antes e depois, Chrome sem limitação de rede, três contextos novos por tamanho. Antes de editar as secções, compilei a versão anterior em separado, já com o pacote Lenis instalado mas sem o importar. Usei Resource Timing mais a transferência do documento HTML. A amostra inicial foi recolhida aos 2,5 s. Para o total, forcei a descodificação das imagens e visitei o Sobre. LCP e CLS são medianas iniciais anteriores a esse deslocamento.

| Indicador | Desktop 1440 antes | Desktop depois | Touch 390 antes | Touch depois |
| --- | ---: | ---: | ---: | ---: |
| Inicial, bytes | 835 447 | 804 401 | 381 517 | 373 756 |
| Total, bytes | 870 223 | 840 988 | 411 803 | 391 860 |
| JS inicial, bytes | 407 182 | 418 549 | 117 829 | 120 006 |
| GLB total, bytes | 84 806 | 84 806 | 0 | 0 |
| LCP inicial, ms | 76 | 84 | 80 | 80 |
| CLS inicial | 0,0010 | 0,0010 | 0,0013 | 0,0013 |

O First Load JS da raiz reportado pelo Next passou de 115 para 116 kB. A transferência total caiu 3,4% no desktop e 4,8% no mobile. A redução nas imagens compensou o acréscimo de JavaScript. O modelo permaneceu em cache durante a segunda cena. O LCP desktop variou de 68 a 500 ms antes e de 80 a 440 ms depois. A execução local, o cache do otimizador de imagens e o uso de GPU por software limitam a comparação. Faltam hardware real, Safari e Firefox, rede móvel e métricas de campo. Os testes confirmaram os URLs presentes no código, sem verificar a disponibilidade externa dos projetos.

### Como rever

Abrir [a versão de produção local](http://127.0.0.1:3198/) enquanto o processo estiver ativo, ou executar `npm ci` e `npm run dev` na raiz e visitar [localhost:3000](http://localhost:3000/). Para uma compilação de produção local, usar `npm run build` e `npm run start -- -H 127.0.0.1 -p 3198` com a porta disponível e sem outro Next a escrever na mesma pasta .next. O build requer acesso às fontes. O formulário está ligado ao EmailJS fora dos testes.

Rever a cadência das máscaras, abrir cada serviço, percorrer o Processo nos dois sentidos e observar o leque metálico no Sobre. Repetir com movimento reduzido. O próximo passo é a aprovação visual de Arthur.
