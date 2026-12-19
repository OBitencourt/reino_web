# Reino Web 2.0 — Direção criativa

## Direção aprovada
**Editorial & Imersivo** é a combinação aprovada após discussão com Arthur. O conceito interno "The Digital Kingdom" traduz arquitetura, estratégia, construção e presença de marca. O público não precisa conhecer esse nome. O Reino Web não deve parecer um jogo de xadrez, um portal medieval nem um showreel que esconde o serviço.

Posicionamento: estúdio digital independente especializado em websites e experiências digitais, com acabamento premium sem excluir comércios locais, PMEs ou marcas pessoais. A marca deve impressionar profissionais de design, mas um dono de restaurante, barbearia ou empresa precisa perceber o que é oferecido e como pedir um orçamento em poucos segundos.

## Norte visual
- Contraste preto, branco suave e roxo de marca (#832EFF), textura granulada subtil e materiais táteis.
- Tipografia grande, estrutura editorial, composições assimétricas, linhas finas, espaço negativo, poucas superfícies pesadas e cantos pouco arredondados.
- Dois ou três momentos coreografados de alto impacto, intercalados por conteúdo calmo, legível e comercial.
- Evitar estética comum de template: bento grid gratuito, cards iguais, glassmorphism indiscriminado, gradientes genéricos, efeitos neon, texto em todas as direções e ícones decorativos repetidos.
- Evitar exagero temático: nada de castelos genéricos, coroas, reis ou frases pretensiosas repetidas. O próprio símbolo tem personalidade suficiente.

## Identidade e logo
Usar **public/brand/reino-web-logo.svg**, o SVG enviado pelo Arthur: monograma R com a forma da torre de xadrez em roxo no lado esquerdo e traços brancos no direito. O ficheiro tem viewBox 0 0 50 59, contornos específicos e um filtro de ruído na parte roxa. O logo atualizado é fonte de verdade; o antigo SVG da pasta public/images não prevalece.

Preservar a silhueta e proporções. A versão 3D interpreta profundidade, bevel, materiais, luz e movimento, mas deve regressar à silhueta original num enquadramento frontal. Não substituir pelo modelo genérico de uma torre de xadrez, letra R de fonte pronta ou coroa. Não modificar o SVG fonte para satisfazer um importador 3D: gerar uma cópia técnica para conversão.

## Referências — estudar decisões, não copiar
Estas URLs são ponto de partida. Algumas experiências podem ter mudado ou estar indisponíveis: abrir e observar apenas se as ferramentas permitirem; registar observações reais, não fingir navegação.

| Referência | Elemento a estudar | Aplicação própria |
|---|---|---|
| https://lusion.co/ | Arte 3D, materiais, luz e integração com conteúdo | Monograma arquitetónico autoral, composição legível |
| https://studiofreight.com/ | Tipografia, posicionamento e editorial | Hierarquia de títulos e intervalos, não copiar o layout |
| https://locomotive.ca/ | Narrativa, projetos e ritmo de scroll | Projetos grandes e leitura progressiva, sem scroll hijacking |
| https://activetheory.net/ | Experiência imersiva e transições | Cena única e controlada na Hero |
| https://14islands.com/ | Interação por cursor e apresentação criativa | Microinterações com propósito |
| https://tympanus.net/codrops/ | Técnicas, não ativos prontos | Implementações próprias, documentar licenças se usar código externo |

Estudos técnicos úteis:
- [Trionn — coordenar GSAP, Three.js e Lenis](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/): sincronização entre camadas; não precisamos de som.
- [Crosswire — Unseen Studio](https://tympanus.net/codrops/2023/04/04/case-study-crosswire/): construir um ambiente 3D a partir de elementos de marca.
- [Thibault Guignand — GSAP, shader uniforms e clip-path](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/): coordenação de reveals.
- [GSAP Showcase](https://gsap.com/showcase/), [Three.js Examples](https://threejs.org/examples/), [Awwwards](https://www.awwwards.com/): investigação adicional estritamente direcionada.

Se houver acesso a browser, comparar exemplos desktop e mobile e guardar num pequeno reference log: URL, efeito observado, o que funciona, aplicação no Reino Web, custo e risco. Não importar conteúdo protegido, assets de referência, fontes sem licença nem usar frames de sites como imagens do site final.

## Narrativa da homepage
A estrutura abaixo é a proposta de trabalho. O foco e o layout final são validados em cada checkpoint.

### Header
Símbolo original e nome da marca. Navegação: Projetos, Serviços, Sobre, contacto (CTA). Pode ser sticky quando útil; fundo sólido ou leve translucidez de contraste. Menu mobile com fecho via teclado e foco correto. Não esconder links essenciais atrás de interações 3D.

### Hero — The Kingdom
Desktop: tipografia forte à esquerda, símbolo 3D à direita, composição generosa (pode exceder discretamente a coluna, nunca tapar CTA ou texto). Grid editorial; zona da Hero suficientemente ampla para o enquadramento, mas sem scroll obrigatório. Mobile: título primeiro, CTA acessível, imagem/cena depois ou integrada sem sobreposição.
- Headline de trabalho: **O digital não precisa ser comum.**
- Subtítulo: "Criamos websites e experiências digitais para marcas que querem destacar-se."
- CTA primário: "Iniciar um projeto" → contacto.
- CTA secundário: "Explorar projetos" → projetos.
- Objeto: monograma do logo em peças suspensas/dimensionalizadas, luz roxa controlada, superfície metálica e fundo escuro. Ver motion guidelines.
- O texto nunca depende de Canvas, incluindo quando JavaScript, 3D ou efeitos estão indisponíveis.

### Showreel opcional
Pequeno mosaico editorial ou loop silencioso e original de projetos, apenas se houver materiais suficientes e qualidade real. Não inventar visualizações de trabalhos não executados ou vídeos de stock como provas do portfólio. Se não houver recursos bons, omitir em vez de preencher espaço.

### Projetos selecionados
Priorizar imagens grandes e uma composição editorial de aspecto próprio, alternando dimensões quando a diferença beneficia a apresentação. Desktop pode usar grid de 2 colunas e um projeto em destaque full-width. Mobile vertical. Cada projeto: nome, tipo, imagem e link acessível. Hover cinematográfico é complementar. Evitar catalogar trabalhos por tecnologias em excesso: comunicar o objetivo e trabalho realizado.
- Apresentar exclusivamente Flux e Shard em / e /portfolio, ambos identificados como «Apenas design UX/UI». Manter as imagens e links reais do Dribbble. Flux poderá vir a ser desenvolvido. Até confirmação, não mostrar código, demo ou publicação. Não inventar resultados, métricas, clientes, testemunhos, prémios ou datas.
- Projeto pessoal/conceptual deve ser identificado. Confirmar quais estão online e quais são design antes de marcar como implementado.
- Futura rota /portfolio/[slug] pode ser acrescentada após aprovação, com contexto, objetivos, processo, decisões de design, funcionalidades e imagens reais. Evitar páginas vazias. /portfolio deve continuar acessível.

### Serviços
Reformular os serviços existentes em linguagem centrada no cliente:
- Web Design: experiências personalizadas e UX/UI.
- Web Development: websites, lojas online e aplicações, conforme necessidade.
- Creative Development: animações, interatividade, 3D.
- Digital Design: recursos visuais e design para marcas, preservando a oferta de social media design.
Componente proposto: lista editorial expansível, título, benefício e entrega concreta. Pode existir um objeto/cena que muda com a seleção, se protótipo provar valor; conteúdo funciona sem efeito.

As quatro expansões ilustram um gesto de cada serviço. A grelha recebe uma interface, o código forma uma janela, órbitas constroem um volume e um cartaz desdobra-se em três peças.

### Processo
A mesma série de contornos transforma-se em círculos, rosácea, planos e leque. A escultura seguinte retoma este movimento com 31 lâminas da curva do R. Usar rótulos PT visíveis (Descoberta, Design, Desenvolvimento, Lançamento), com descrição breve. Secção sticky opcional no desktop, layout vertical normal no mobile/reduced-motion. Não transformar isto num carrossel obrigatório.

### Sobre
Estúdio independente; explicar filosofia, atenção ao detalhe e relação entre estética e funcionalidade. Não fingir equipa numerosa ou experiência com grandes clientes. Evitar biografia pessoal longa, se não for relevante para venda.

### Contacto e footer
Momento final de alto contraste roxo, texto branco ou escuro conforme contraste testado. Headline de trabalho: "Vamos criar algo extraordinário." CTA/contacto e formulário reais; nome, email, mensagem, estado de envio/sucesso/erro. Um campo de tipo de projeto é opcional e exige atualização do template de contacto. Sem promessa de resposta num prazo não confirmado. Links reais, copyright sem ® não confirmado, sem redes/endereços inventados.

## Conteúdo e proposta comercial
Textos claros, breves, sem jargão que o empresário não entende. Português europeu é preferência proposta para o mercado português; confirmar antes de finalizar. Evitar traduções literais, frases de IA e claims sem prova. Não acrescentar preço, cliente, avaliações, garantias, certificações ou estatísticas sem fonte fornecida pelo Arthur.

## Futuro portfólio de demonstração (não implementar junto do redesign)
1. Restaurante premium: menu, reserva/contacto, fotografia gastronómica.
2. Imobiliária: catálogo, filtros, captação de contactos.
3. Barbearia: serviços, preços, equipa e marcações.
4. Clínica de estética: tratamentos, pedidos de consulta; sem alegações médicas inventadas.
5. Detalhe automóvel: imagens, antes/depois, orçamento.
Cada projeto terá identidade própria, dados fictícios claramente identificados como conceito/demo, interação útil e ação honesta (não simulada como negócio real). Não reutilizar o mesmo template com cores diferentes.

## Checkpoint criativo
Aprovar com Arthur: silhueta e acabamento do logo, composição desktop/mobile, hierarquia e copy, uma opção tipográfica, animações principais e fallback. Mockups e screenshots devem estar rotulados como protótipos, não entregas finais. A identidade é aprovada; materiais, tipografia, textos definitivos e execução permanecem sujeitos a revisão.
