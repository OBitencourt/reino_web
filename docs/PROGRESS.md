# Reino Web 2.0 · 18 de dezembro de 2026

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
