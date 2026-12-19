# Reino Web — Design system de trabalho

A identidade de marca (preto, roxo, branco, símbolo atualizado) e a direção Editorial & Imersivo estão aprovadas. Os valores seguintes são propostas iniciais a validar no protótipo, não um design final fechado.

## Tokens
| Token | Valor inicial | Uso |
|---|---|---|
| background | #090909 | fundo da experiência |
| surface | #141414 | superfícies secundárias |
| brand | #832EFF | ação/destaque, luz 3D |
| brand-soft | #BB8FFA | destaques leves |
| foreground | #F1F1F1 | texto principal |
| muted | #999999 | texto secundário |
| border | #303030 | separadores decorativos |
| border-control | #777777 | contorno de controles quando necessário |
| focus | #BB8FFA | foco visível no fundo escuro |

Usar tokens semânticos do Tailwind v4 via @theme e, se necessário, variáveis CSS. Exemplo inicial (ajustar após medir):
```css
@import "tailwindcss";

@theme {
  --color-background: #090909;
  --color-surface: #141414;
  --color-brand: #832eff;
  --color-brand-soft: #bb8ffa;
  --color-foreground: #f1f1f1;
  --color-muted: #999999;
  --color-border: #303030;
  --color-border-control: #777777;
  --color-focus: #bb8ffa;
}
```
Assim os componentes usam bg-background, text-foreground, border-border, etc., sem copiar hex por toda a aplicação. Não definir duas fontes de verdade para os mesmos tokens. Estilos inline ficam reservados a valores animados/realmente dinâmicos. Não usar border decorativa como único indicador de campo ou foco.

Contraste: verificar combinações de texto/CTA reais (4.5:1 para texto normal, 3:1 para texto grande e componentes relevantes); a cor de marca não é garantia automática de contraste. Testar estados hover, disabled, focus, texto sobre a cena e área de contacto. Nunca depender apenas de cor.

## Tipografia
Preferência de trabalho: **Space Grotesk (display) + Manrope (body)**. Comparar a mesma composição com Manrope + Geist e Syne + Manrope (alternativa de maior personalidade). Escolher só uma dupla, em next/font conforme disponibilidade/licença, com subconjuntos, pesos necessários e fallback do sistema. Não instalar as três combinações definitivamente. Se fontes remotas bloqueadas, usar fallback local temporário e declarar visual não definitivo.
- Display Hero: clamp(2.75rem, 6.5vw, 7rem), line-height .95–1.05, tracking subtilmente negativo; ajustar para evitar cortes em PT.
- Section h2: clamp(2rem, 4vw, 4.75rem), line-height 1.05–1.15.
- H3: 1.4–2rem, line-height 1.2.
- Corpo: 1–1.125rem, line-height 1.55–1.7.
- Meta/legenda: .875–1rem, contraste adequado.
- Parágrafos: coluna confortável, ~45–70 caracteres quando possível. Não forçar quebras arbitrárias que falham no mobile; evitar uppercase em blocos longos.
- Headings semânticos: h1 único por página, h2 por secção; tamanho visual não determina nível HTML.

## Layout responsivo
- Grid conceitual: 12 colunas desktop, 8 tablet, 4 mobile. Usar CSS Grid/Flex com Tailwind, sem sistema pesado de layout.
- Content max width de partida 1440px, largura fluida; algumas imagens/cenas podem sangrar até a borda se não causar overflow.
- Gutter: 20px mobile, 32px tablet, 56–80px desktop. Espaçamento vertical típico 64–80px mobile, 96–144px desktop. Escala base 4/8px; valores arbitrários só quando a composição realmente exige.
- Breakpoints Tailwind padrões inicialmente: sm 640, md 768, lg 1024, xl 1280, 2xl 1536. Decidir transições de layout por conteúdo, não por detectar dispositivo no JS.
- Hero: no desktop duas áreas (aprox. 55% texto / 45% cena, conforme enquadramento); no mobile título/CTA e canvas/poster com aspect ratio reservado. Evitar forçar 100vh onde não cabe; considerar svh/dvh quando apropriado.
- Header/footer alinhados ao mesmo grid. Não usar fixed/absolute para todo o layout; apenas camadas, decoração e cenas cujo espaço esteja reservado.
- Cards de projeto: proporções coerentes e alt real, sem recortar detalhes cruciais; priorizar mídia e legenda. Layout editorial com variação deliberada, não cards uniformes em todas as secções.
- Cantos: 0–8px em superfícies editoriais; 4–12px em botões e inputs se fizer sentido. Evitar arredondamentos excessivos e sombras em toda parte.

## Componentes mínimos
Faça componentes reutilizáveis apenas quando houver repetição. Preferir children/props simples.
- Container/Section: wrapper coerente com largura, gutter e landmarks.
- Header/Nav: marca, links, CTA, menu mobile.
- Button/Link: ação primária, secundária e textual; não usar button para link. Estados hover, focus-visible, active, loading/disabled quando aplicável. CTA com texto claro; ícones decorativos aria-hidden.
- ProjectPreview: imagem, nome, categoria/descrição e link; foco e interação de teclado equivalentes ao hover.
- A galeria alterna imagem e legenda em doze colunas no desktop. Em mobile a imagem precede a legenda. Usar o estado de cada projeto junto ao índice e um único link descritivo para o design.
- No processo claro, reservar a tipografia maior à composição com gráfico lateral. A grelha estática usa títulos mais pequenos e uma figura por fase.
- ServiceList: lista ou accordion semântico, aproveitando details/summary se suficiente.
- ContactForm: labels reais, tipos, required/validação, estados e feedback acessível.
- Reveal: wrapper opcional apenas para motion, não alterar semântica dos filhos.
- Scene/SceneFallback: separar renderização 3D e imagem estática; conteúdo sempre no DOM.

## Acessibilidade visual
- Alvos interativos confortáveis (preferência 44px em mobile), foco visível com contraste; não remover outline sem substituto.
- Skip link para conteúdo principal. Navegação por teclado, Escape/menu e foco restaurado. Sem armadilha de foco em menus.
- Evitar texto sobre detalhes 3D ou vídeo sem máscara/contraste. Canvas decorativo não interfere com links e controles.
- Informação sempre disponível sem hover, motion ou cor. Mensagens de erro associadas aos inputs e feedback anunciado quando apropriado.
- Sem autoplay com som, flashing ou movimento obrigatório. Ver MOTION_GUIDELINES.md.

## Assets e mídia
- SVG de marca original: public/brand/reino-web-logo.svg. Manter viewBox, geometria e versão de referência. Testar legibilidade em pequeno tamanho e favicon.
- Imagens de projeto: otimizar os PNGs grandes originais em WebP/AVIF quando qualidade permitir; não eliminar originais até aprovação. Usar sizes responsivo e dimensões/ratio; evitar carregar imagens abaixo da dobra antecipadamente.
- Render 3D estático: WebP/AVIF com contraste e enquadramento idêntico à cena; dimensionado para desktop/mobile, carregamento prioritário se for LCP.
- Recursos novos: autorais ou licença adequada. Se stock/geração for usada, registar procedência; não apresentar recursos genéricos como trabalhos reais.
- Evitar ícones decorativos desnecessários. Se ícones consistentes forem úteis, aproveitar existentes ou escolher uma biblioteca leve, sem duplicação.

## Aprovação visual
Demonstrar pelo menos: 1440x900 e 390x844, Hero sem animação/sem 3D, CTA em foco/hover, nav mobile, uma amostra de projeto, secção de serviços e contacto. Inspecionar fonte real, alinhamento, contraste, recortes e scroll horizontal. Registar escolha de tipografia e tokens alterados antes de consolidar.
