# Reino Web — Motion design e 3D

## Princípio
O movimento reforça a marca, orienta leitura e revela relações; nunca impede o visitante de navegar. A direção Editorial & Imersivo deve ter contrastes de ritmo: momentos de impacto, pausas, conteúdo claro. A complexidade pertence à camada de motion e 3D, não à arquitetura inteira.

## Níveis de implementação
| Tipo | Técnica preferida | Exemplos |
|---|---|---|
| Microinteração | CSS/Tailwind, transform/opacity | links, botões, focus/hover |
| Sequência editorial | GSAP, ScrollTrigger, React refs | revela linhas, máscara, sticky, timeline |
| Cena 3D | Blender + GLB, Three.js / R3F, Drei se útil | logo, câmara, materiais e luz |
| Shaders | GLSL apenas com benefício comprovado | distorção, ruído, transição |
Motion existente pode ser usado onde já funciona; evitar duplicar GSAP para a mesma propriedade. Lenis é obrigatório na raiz da aplicação para dispositivos com apontador preciso e movimento permitido. Não adicionar Web Audio. Não usar custom cursor se prejudica acessibilidade. Não usar plugins pagos ou dependências não compatíveis sem autorização.

## Hero: requisito de fidelidade ao SVG
Fonte: public/brand/reino-web-logo.svg (viewBox 0 0 50 59). A parte roxa forma o eixo/torre, a parte branca forma a curva e a perna do R. A geometria precisa sobreviver à escultura 3D. A serifa, recortes e proporções devem manter a leitura a 0°; não usar uma torre de xadrez genérica. A textura granulada original pode ser interpretada com roughness/normal discreta, sem reproduzir ruído vetorial dentro de um material caro.

### Pipeline Blender (quando o ambiente permitir)
1. Verificar blender --version e opções de render; testar Python e export GLB. Não alegar que Blender está disponível se o comando falhar. Se ausente, documentar alternativa procedural Three.js a partir de curvas e preservar caminho de migração. Não instalar software externo no sistema sem autorização.
2. Criar uma cópia técnica do SVG: converter strokes em contornos fechados reais e separar shapes roxos e brancos, preservando bounding box; remover filtros SVG só da cópia de importação. Validar visualmente a cópia sobre o original (imagem/overlay frontal).
3. Importar contornos como curvas no Blender, ajustar e extrudir em profundidade; unir/intersectar apenas quando necessário para evitar z-fighting, buracos, duplas faces e superfícies sobrepostas. Aplicar bevel moderado; manter arestas legíveis. Separar grupos (eixo/torre, topo/curva do R, perna/base) somente se a divisão respeitar a silhueta.
4. Centralizar origem e escala, aplicar transformações, agrupar/nomear meshes (Rook, RUpper, RLeg, com nomes consistentes no export), validar face normals, escala e pivots. Não hardcodar muitos polígonos/pontos se já houver dados de curva aproveitáveis.
5. Testar dois acabamentos originais: (A) torre roxa anodizada com granulado delicado + R de metal prateado/branco; (B) torre roxa acetinada + R em cerâmica ou metal fosco claro. Ambos com luz de recorte roxa e fundo preto. Evitar tudo cromado/espelhado se obscurece os contornos. Criar renders frontal e 3/4 para comparação. Materiais finais aprovados após ver, não escolher com base só em descrição.
6. Iluminação de studio: key neutra suave, fill moderado e rim roxa, contraste controlado. Render transparente/escuro para poster, sem lettering inventado. Texturas próprias ou licenciadas; ambiente/iluminação não precisa ser exportado se recriado na web.
7. Exportar GLB com nomes, materiais e grupos necessários. Validar abrir/renderizar o GLB no viewer real, não confiar apenas no render Blender (materiais/iluminação podem divergir). Evitar exportar câmaras, lights, objetos ocultos e dados desnecessários. Aplicar compressão mesh/texturas somente após comparar resultados e compatibilidade.
8. Conservar código de geração reproduzível em scripts/blender/build_reino_logo.py, fonte .blend em assets/3d-source/ (ou caminho Git documentado), GLB em public/models/reino-logo.glb e poster em public/images/reino-logo-poster.webp. Não colocar .blend pesado em public. Documentar como regenerar, ferramentas/versões, parâmetros, tamanho e concessões. Arquivos grandes: avaliar Git LFS com Arthur em vez de impor automaticamente.

### Storyboard da Hero — duração indicativa
Os tempos são pontos de partida, testar visualmente; não há ecrã preto de loading nem scroll bloqueado.
| Momento | Ação | Comportamento |
|---|---|---|
| Primeiro paint | Texto, botão e poster imediatamente visíveis | Render HTML; 3D não é dependência do conteúdo |
| Entrada (0–1,2 s) | Reveal do título, nav e CTA com stagger curto | Links sempre clicáveis; não animar tamanho/layout |
| Montagem (~0,2–1,6 s) | Peças chegam de deslocamentos pequenos, orientam-se e encaixam | Sequência 3D quando GLB estiver pronto; manter posição final se utilizador já fez scroll |
| Repouso | Logo frontal/3-4 leve, movimento muito discreto | Sem giro infinito obrigatório; cena estabiliza |
| Cursor (desktop) | Inclinação suave (aprox. 4–8°), damping e retorno | Não capturar clique/scroll; desativar em touch/reduced-motion |
| Scroll de saída | Reenquadrar câmara ou rotacionar o monograma ligeiramente; dissolver numa transição para projetos | Progressão reversível, sem travar; evitar pin longo |
A história espacial precisa ter um ponto de repouso frontal reconhecível. Se o asset demora, mostrar poster e trocar sem flash; não reiniciar a intro sobre quem já fez scroll. Botão/anchor continuam navegáveis durante toda a sequência.

## Implementação web
- Conteúdo editorial em componente server quando possível; wrapper client dedicado para Canvas, lazy/dynamic loading conforme arquitetura Next. Reservar dimensões do poster, sem layout shift.
- React Three Fiber para cena declarativa, Drei só para helpers efetivos. Utilizar useFrame, refs e interpolação para movimento por frame; não chamar setState a cada frame. Animação de grupos pela timeline com refs, evitando duas fontes que disputem posição/rotação. Separar grupo de montagem, grupo de pointer e câmara quando necessário.
- Controlar cleanup de GSAP com gsap.context()/revert ou hook adequado; limpar ScrollTriggers criados, listeners e observers. Não matar triggers de outras secções indiscriminadamente. Recalcular medidas após alterações reais de tamanho/fontes/asset.
- Render demand/pausa quando a cena estiver em repouso ou fora da viewport (exceto enquanto houver animação efetiva); usar invalidate quando apropriado. Pausar em tab invisível. Limitar DPR e sombras/postprocess; ajustar dinamicamente se medição justificar. Sem loop de render paralelo desnecessário.
- Uma cena principal na Hero. Se serviços/contato usarem 3D, preferir reuso de assets/Canvas quando for simples, ou carregar isoladamente sob demanda após medir. Não montar vários Canvas pesados simultaneamente só pelo efeito.
- Seguir a [integração oficial do Lenis](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger). Usar um controlador em src/components/motion, autoRaf desligado, segundos do ticker GSAP convertidos em milissegundos, lagSmoothing(0) e ScrollTrigger.update no evento scroll. Manter a janela como superfície de scroll. Tratar os fragmentos locais com foco e histórico e interromper a inércia ao navegar. Desmontar ao mudar a preferência. Touch e movimento reduzido usam scroll nativo.
- Para Projetos e Processo, preferir timelines CSS ligadas à vista onde suportadas. Preservar as composições legíveis sem suporte. Os serviços usam SVG e animações finitas na entrada ou reabertura, também por toque e teclado.
- Sobre usa uma instância da geometria RUpper repetida 31 vezes, segundo scripts/blender/build_studio.py. Carregar perto da secção, renderizar por atualização de scroll ou tamanho e manter o render WebP até a apresentação do primeiro frame.
- Shaders: arquivos com nomes, comentários sobre uniforms, efeito e limitações; usar somente para efeito aprovado. Disponibilizar versão CSS/poster quando shader falhar. Não escrever um framework de animação geral se timeline local é suficiente.

## Motion nas secções
- Projetos: reveal com clip-path/translação curta e hover leve (deslocamento, zoom discreto, ou shader se houver ganho real). Link e informação visíveis antes do hover. Não disparar distorção em todos os elementos.
- Serviços: accordion/lista com mudança de detalhe visual; animação de expansão curta sem deslocar leitura. Objeto opcional com transição curta, nenhuma ação depende da cena.
- Processo: gráfico sticky no desktop com espaço suficiente e suporte para a timeline. Manter fluxo livre e ilustrações individuais em mobile e com movimento reduzido.
- Contacto/footer: mudança de contraste e reveal curto; sem atraso para interagir.
- Navegação de rota: só depois de validar páginas; preservar comportamento do botão voltar, URL/scroll, foco e acessibilidade. Sem transição que esconda conteúdo ou cause ecrã branco.
- Ritmo sugerido: microinterações 120–240 ms, reveal editorial 350–700 ms, sequência principal até aprox. 1.6 s. Stagger 30–80 ms entre linhas, evitar escalonar dezenas de letras. Não usar delays fixos longos para dependências visuais.

## Fallback, acessibilidade, performance
- prefers-reduced-motion desativa montagem, parallax, pin, cursor e reveals deslocados; renderizar pose final estática. Se possível respeitar alteração da preferência em tempo real. Mostrar conteúdo acessível sem JS ou canvas.
- Para touch, aparelho lento, WebGL indisponível, erro de contexto ou erro de GLB: poster equivalente, sem mensagem de erro interna ao visitante, mantendo CTA e leitura. Browser com WebGL software não reproduz necessariamente GPU real. Testar perda de contexto/falha do loader quando viável.
- Canvas decorativo aria-hidden, pointer-events none quando o pointer vier da região externa; sem focus trap. Não ocultar conteúdo sem garantia de reexibição. Nada de som automático.
- Orçamento inicial (metas, não bloqueios absolutos): GLB <= 1.5 MB preferível e <= 2.5 MB antes de exigir justificativa; poster < 250 KB se qualidade permitir, texturas no máximo 1–2K salvo necessidade. Priorizar silhueta e qualidade; medir bundle e rede, não prometer 60 fps universal. Observar jank, CLS, render e consumo em mobile. DPR de partida 1–1.5 com limite ajustável; testar perda visual. Metas de produção LCP <=2.5s, CLS <=0.1 e INP <=200ms no p75, não alegar dados de campo com Lighthouse local.
- Não sacrificar carregamento inicial para preload de todos os projetos ou efeitos. Playwright: screenshots de pose inicial/final; verificar CTA com cena atrasada, bloqueada, sem WebGL e reduced-motion; verificar rolagem natural e console/network. Performance em produção requer hardware e rede reais.

## Critérios de aceitação do protótipo
- Render frontal comparado ao SVG, com proporções e leitura reconhecíveis; duas opções de material demonstradas em render/screenshot.
- Hero completa e original, desktop e mobile, com legibilidade, navegação e CTA corretos. Título e poster disponíveis imediatamente.
- Montagem suave e coerente, pointer/scroll opcionais, sem bloqueio; saída não interfere no resto da página.
- GLB real reaberto no browser, assets e código de geração entregues; se inviável, relatar exatamente o fallback técnico e o que falta testar.
- Comparar screenshots 1440x900 e 390x844, console sem erros críticos novos e verificar reduzido/no-WebGL. Reportar tamanhos e resultados de testes realmente executados.
- Aguardar aprovação visual de Arthur antes de integrar a cena na homepage definitiva. Não vender o protótipo como final.
