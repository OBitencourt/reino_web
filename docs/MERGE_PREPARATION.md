# Preparação para integrar o redesign em master

> **Atualização de 19 de dezembro de 2026.** Este inventário é histórico. O PR #2 integrou só o protótipo. Consultar o [diagnóstico de produção](PROGRESS.md) e o [procedimento atualizado](../README.md#publicar-na-vercel) antes da próxima integração.

Inventário de 18 de dezembro de 2026, antes de qualquer limpeza. «Local» identifica um ficheiro presente no disco e ausente do índice do Git. As unidades MB e GB são decimais. Os números medem ficheiros no disco, não o tamanho comprimido do histórico.

**Decisão pendente de Arthur.** Nenhum ficheiro foi arquivado, movido, apagado ou retirado do índice nesta auditoria. As regras adicionadas ao .gitignore protegem contra inclusões acidentais. Os ficheiros ignorados precisam de cópia independente antes de qualquer limpeza, troca de máquina ou eliminação do checkout.

## Resumo da proposta

| Destino proposto | Ficheiros | Bytes | Já no Git |
| --- | ---: | ---: | ---: |
| Manter recursos usados pelo site, incluindo favicon | 11 | 4 764 168 | 10 |
| Manter fontes e ferramentas 3D | 6 | 215 085 | 4 |
| Arquivar provas da auditoria e da Hero | 32 | 12 299 668 | 32 |
| Arquivar capturas da migração | 6 | 809 428 | 0 |
| Arquivar primeira versão da Homepage | 49 | 10 243 776 | 0 |
| Arquivar revisão final com índice e vídeos | 81 | 21 765 176 | 0 |
| Arquivar render intermédio do Sobre | 1 | 2 312 264 | 0 |
| Arquivar separadamente imagens da versão antiga, após confirmar usos externos | 22 | 8 077 866 | 22 |

As evidências e o render somam **47,43 MB**. Com a coleção legada, o máximo a arquivar é **55,51 MB** em 191 ficheiros. Dos 191, 137 são locais (35 130 644 bytes) e 54 estão rastreados (20 377 534 bytes). O arquivo dos 22 recursos públicos é opcional e exige uma decisão separada, pois os URLs públicos deixariam de funcionar se fossem removidos. Não proponho descartar originais.

## Estado de integração

- Branch atual `redesign/reino-web-v2` em `c57feb7`. A referência local de `master` está em `1749835` e coincide com `origin/master` no checkout. O histórico local indica zero commits exclusivos de master e dois exclusivos do redesign. Não houve consulta ao remoto, pelo que a posição atual do servidor precisa de confirmação antes do merge.
- As fases 2 e 3 e o polimento ainda têm alterações por guardar no Git. Um merge apenas dos commits atuais deixaria de fora a Homepage revista. Não havia alterações preparadas no índice. As 13 eliminações de código que já existiam no início desta auditoria pertencem à migração anterior e não fazem parte desta proposta.
- Preservar todos os Markdown, incluindo `AGENTS.md`, `README.md`, `docs/CREATIVE_DIRECTION.md`, `docs/DESIGN_SYSTEM.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/MOTION_GUIDELINES.md`, `docs/PROGRESS.md` e este inventário. Manter app, src, configurações atuais, manifestos npm e lockfile. Rever os ficheiros novos antes de preparar o commit.

### Novos ficheiros essenciais ainda fora do índice

```text
assets/3d-source/studio.blend
public/images/reino-studio.webp
scripts/blender/build_studio.py
src/components/Arrow.tsx
src/components/Footer.tsx
src/components/Header/MobileMenu.tsx
src/components/motion/SmoothScroll.tsx
src/components/motion/scroll.ts
src/scenes/studio/Studio.tsx
src/scenes/studio/blades.ts
src/sections/Contact/ContactForm.tsx
src/sections/Contact/index.tsx
src/sections/Process.tsx
src/sections/Projects.tsx
src/sections/Services/Illustration.tsx
src/sections/Services/Stories.tsx
src/sections/Services/illustration.module.css
src/sections/motion.module.css
src/sections/process.module.css
```

## Manter no repositório

### Recursos do site

Cruzei os caminhos em app e src com os pedidos reais do browser, incluindo os quatro ícones referenciados dinamicamente em Services. A cópia de produção local usada para o ensaio não contém docs, assets ou scripts. Os hashes de app, src, public, manifestos e configurações verificadas coincidem com o checkout. Em Chrome 158 com Playwright, testei /, /portfolio e /lab/hero em 1440 × 900 e 390 × 844. A interceção só permitiu as rotas, recursos internos do Next, favicon e os dez caminhos públicos abaixo, incluindo imagens pedidas através de /_next/image.

O browser pediu os dez recursos públicos. Não houve pedidos a candidatos a arquivo, erros HTTP ou erros de página. Verifiquei a descodificação das imagens, a expansão dos serviços, as duas cenas no desktop e a alternativa do Sobre em mobile. Nenhum formulário foi enviado. A verificação não cobre sites externos que possam usar os URLs antigos.

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `public/brand/reino-web-logo.svg` | 2 342 | Rastreado |
| `public/models/reino-logo.glb` | 143 980 | Rastreado |
| `public/images/reino-logo-poster.webp` | 159 626 | Rastreado |
| `public/images/reino-studio.webp` | 161 998 | Local |
| `public/images/Design-Flux-LandingPage.png` | 1 688 034 | Rastreado |
| `public/images/DesignShard-LandingPage.png` | 2 587 769 | Rastreado |
| `public/images/code-icon.svg` | 774 | Rastreado |
| `public/images/wireframe-icon.svg` | 1 812 | Rastreado |
| `public/images/megaphone-icon.svg` | 1 871 | Rastreado |
| `public/images/shine.svg` | 556 | Rastreado |
| `app/favicon.ico` | 15 406 | Rastreado |

### Manutenção 3D

O script do logótipo lê o SVG de marca, escreve os contornos, a fonte Blender e o GLB, e gera as provas de material. Cria a pasta de evidência quando necessário. O script do Sobre abre reino-logo.blend e grava studio.blend e studio.png. O WebP final permanece em public. Desde 19 de dezembro, o gerador de poster usa a homepage na porta 3197. A rota de laboratório foi removida.

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `scripts/blender/build_reino_logo.py` | 7 715 | Rastreado |
| `scripts/blender/build_studio.py` | 2 144 | Local |
| `scripts/blender/poster.mjs` | 1 406 | Rastreado |
| `assets/3d-source/outlines.svg` | 3 219 | Rastreado |
| `assets/3d-source/reino-logo.blend` | 97 795 | Rastreado |
| `assets/3d-source/studio.blend` | 102 806 | Local |

## Arquivar fora do repositório, após aprovação

Manter a hierarquia desde a raiz do projeto num arquivo privado com data. Incluir o índice HTML junto dos vídeos e imagens. O Markdown contém 109 referências para 99 ficheiros de evidência distintos, todos presentes na auditoria. Se as provas saírem do checkout, esses links dependem de restaurar a árvore original. Registar o destino e o procedimento de restauro no PROGRESS.md antes da retirada. Uma cópia do Markdown junto do arquivo, na mesma estrutura, também permite consultar o histórico offline.

Conferir a contagem, tamanhos e SHA-256 de origem e destino e testar a abertura do índice e dos vídeos antes de retirar originais. A comparação por SHA-256 encontrou cinco grupos de capturas idênticas. Manter os nomes diferentes no arquivo para conservar os cenários e ligações.

### Provas iniciais e renders de materiais

Os 32 ficheiros seguintes continuam rastreados, apesar das regras de exclusão. Depois de confirmar o arquivo, uma operação explícita no índice, limitada a estes caminhos, pode mantê-los no disco e deixar de os versionar. Os commits anteriores continuam a conter os binários. Não é necessário reescrever o histórico.

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `docs/evidence/A-front.png` | 686 476 | Rastreado |
| `docs/evidence/A-three-quarter.png` | 738 934 | Rastreado |
| `docs/evidence/assembly.png` | 592 184 | Rastreado |
| `docs/evidence/B-front.png` | 662 268 | Rastreado |
| `docs/evidence/B-three-quarter.png` | 698 399 | Rastreado |
| `docs/evidence/baseline-home-1440.jpg` | 72 740 | Rastreado |
| `docs/evidence/baseline-home-390.jpg` | 38 931 | Rastreado |
| `docs/evidence/baseline-portfolio-1440.jpg` | 148 759 | Rastreado |
| `docs/evidence/baseline-portfolio-390.jpg` | 54 863 | Rastreado |
| `docs/evidence/cursor.png` | 585 150 | Rastreado |
| `docs/evidence/exit.png` | 107 203 | Rastreado |
| `docs/evidence/focus.png` | 583 644 | Rastreado |
| `docs/evidence/hero-1024.png` | 347 234 | Rastreado |
| `docs/evidence/hero-1280.png` | 411 765 | Rastreado |
| `docs/evidence/hero-1440.png` | 582 246 | Rastreado |
| `docs/evidence/hero-1920.png` | 808 880 | Rastreado |
| `docs/evidence/hero-320.png` | 59 919 | Rastreado |
| `docs/evidence/hero-360.png` | 119 533 | Rastreado |
| `docs/evidence/hero-390.png` | 157 518 | Rastreado |
| `docs/evidence/hero-768.png` | 242 356 | Rastreado |
| `docs/evidence/hover.png` | 585 337 | Rastreado |
| `docs/evidence/legacy-contact.jpg` | 35 869 | Rastreado |
| `docs/evidence/legacy-services.jpg` | 108 923 | Rastreado |
| `docs/evidence/manrope-geist.png` | 597 615 | Rastreado |
| `docs/evidence/menu.png` | 119 546 | Rastreado |
| `docs/evidence/nojs.png` | 596 152 | Rastreado |
| `docs/evidence/nowebgl.png` | 596 152 | Rastreado |
| `docs/evidence/overlay.png` | 9 239 | Rastreado |
| `docs/evidence/reduced.png` | 596 152 | Rastreado |
| `docs/evidence/scroll.png` | 351 940 | Rastreado |
| `docs/evidence/slow.png` | 405 805 | Rastreado |
| `docs/evidence/syne-manrope.png` | 597 936 | Rastreado |

### Fase 2

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `docs/evidence/phase2/home-1440.jpg` | 180 084 | Local |
| `docs/evidence/phase2/home-390.jpg` | 132 107 | Local |
| `docs/evidence/phase2/lab-1440.jpg` | 124 628 | Local |
| `docs/evidence/phase2/lab-390.jpg` | 54 924 | Local |
| `docs/evidence/phase2/portfolio-1440.jpg` | 170 733 | Local |
| `docs/evidence/phase2/portfolio-390.jpg` | 146 952 | Local |

### Fase 3 antes do polimento

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `docs/evidence/phase3/about-1440.jpg` | 159 529 | Local |
| `docs/evidence/phase3/about-390.jpg` | 86 825 | Local |
| `docs/evidence/phase3/about-768.jpg` | 130 552 | Local |
| `docs/evidence/phase3/assembly-1440.jpg` | 163 027 | Local |
| `docs/evidence/phase3/contact-1440.jpg` | 103 851 | Local |
| `docs/evidence/phase3/contact-390.jpg` | 51 894 | Local |
| `docs/evidence/phase3/contact-768.jpg` | 61 921 | Local |
| `docs/evidence/phase3/creative-1440.jpg` | 93 529 | Local |
| `docs/evidence/phase3/creative-390.jpg` | 62 037 | Local |
| `docs/evidence/phase3/cta-1440.jpg` | 118 016 | Local |
| `docs/evidence/phase3/cta-390.jpg` | 51 616 | Local |
| `docs/evidence/phase3/cta-768.jpg` | 66 062 | Local |
| `docs/evidence/phase3/cursor-1440.jpg` | 158 874 | Local |
| `docs/evidence/phase3/error-1440.jpg` | 67 920 | Local |
| `docs/evidence/phase3/error-390.jpg` | 38 143 | Local |
| `docs/evidence/phase3/focus-1440.jpg` | 159 655 | Local |
| `docs/evidence/phase3/footer-1440.jpg` | 51 632 | Local |
| `docs/evidence/phase3/footer-390.jpg` | 18 623 | Local |
| `docs/evidence/phase3/footer-768.jpg` | 31 332 | Local |
| `docs/evidence/phase3/full-1024.jpg` | 723 970 | Local |
| `docs/evidence/phase3/full-1280.jpg` | 872 587 | Local |
| `docs/evidence/phase3/full-1440.jpg` | 985 307 | Local |
| `docs/evidence/phase3/full-1920.jpg` | 1 225 996 | Local |
| `docs/evidence/phase3/full-320.jpg` | 455 554 | Local |
| `docs/evidence/phase3/full-360.jpg` | 486 563 | Local |
| `docs/evidence/phase3/full-390.jpg` | 510 056 | Local |
| `docs/evidence/phase3/full-768.jpg` | 641 399 | Local |
| `docs/evidence/phase3/hero-1440.jpg` | 158 186 | Local |
| `docs/evidence/phase3/hero-1920.jpg` | 204 126 | Local |
| `docs/evidence/phase3/hero-390.jpg` | 65 392 | Local |
| `docs/evidence/phase3/hero-768.jpg` | 98 956 | Local |
| `docs/evidence/phase3/hover-1440.jpg` | 159 043 | Local |
| `docs/evidence/phase3/menu-390.jpg` | 45 247 | Local |
| `docs/evidence/phase3/nojs.jpg` | 157 238 | Local |
| `docs/evidence/phase3/nowebgl.jpg` | 157 238 | Local |
| `docs/evidence/phase3/process-1440.jpg` | 130 289 | Local |
| `docs/evidence/phase3/process-390.jpg` | 90 201 | Local |
| `docs/evidence/phase3/process-768.jpg` | 100 287 | Local |
| `docs/evidence/phase3/projetos-1440.jpg` | 270 540 | Local |
| `docs/evidence/phase3/projetos-390.jpg` | 128 892 | Local |
| `docs/evidence/phase3/projetos-768.jpg` | 131 745 | Local |
| `docs/evidence/phase3/reduced.jpg` | 161 202 | Local |
| `docs/evidence/phase3/scroll-1440.jpg` | 127 442 | Local |
| `docs/evidence/phase3/services-1440.jpg` | 101 871 | Local |
| `docs/evidence/phase3/services-390.jpg` | 68 851 | Local |
| `docs/evidence/phase3/services-768.jpg` | 77 098 | Local |
| `docs/evidence/phase3/slow.jpg` | 136 658 | Local |
| `docs/evidence/phase3/success-1440.jpg` | 63 114 | Local |
| `docs/evidence/phase3/success-390.jpg` | 33 690 | Local |

### Polimento da fase 3

Os quatro WebM somam 9 439 644 bytes. Guardar este conjunto como referência para a revisão visual e regressões.

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `docs/evidence/polish/about-1440.jpg` | 154 705 | Local |
| `docs/evidence/polish/about-1920.jpg` | 187 825 | Local |
| `docs/evidence/polish/about-390.jpg` | 74 895 | Local |
| `docs/evidence/polish/about-768.jpg` | 113 058 | Local |
| `docs/evidence/polish/assembly-1440.jpg` | 163 096 | Local |
| `docs/evidence/polish/contact-1440.jpg` | 96 870 | Local |
| `docs/evidence/polish/contact-1920.jpg` | 124 336 | Local |
| `docs/evidence/polish/contact-390.jpg` | 42 067 | Local |
| `docs/evidence/polish/contact-768.jpg` | 56 606 | Local |
| `docs/evidence/polish/creative-1440.jpg` | 153 502 | Local |
| `docs/evidence/polish/creative-390.jpg` | 83 171 | Local |
| `docs/evidence/polish/cursor-1440.jpg` | 158 891 | Local |
| `docs/evidence/polish/design-1440.jpg` | 170 801 | Local |
| `docs/evidence/polish/design-1920.jpg` | 215 481 | Local |
| `docs/evidence/polish/design-390.jpg` | 58 011 | Local |
| `docs/evidence/polish/design-768.jpg` | 106 757 | Local |
| `docs/evidence/polish/develop-1440.jpg` | 177 266 | Local |
| `docs/evidence/polish/develop-1920.jpg` | 225 947 | Local |
| `docs/evidence/polish/develop-390.jpg` | 59 280 | Local |
| `docs/evidence/polish/develop-768.jpg` | 113 586 | Local |
| `docs/evidence/polish/discover-1440.jpg` | 137 226 | Local |
| `docs/evidence/polish/discover-1920.jpg` | 182 786 | Local |
| `docs/evidence/polish/discover-390.jpg` | 46 444 | Local |
| `docs/evidence/polish/discover-768.jpg` | 106 757 | Local |
| `docs/evidence/polish/error-1440.jpg` | 67 095 | Local |
| `docs/evidence/polish/error-390.jpg` | 37 991 | Local |
| `docs/evidence/polish/flux-1440.jpg` | 102 191 | Local |
| `docs/evidence/polish/flux-1920.jpg` | 133 423 | Local |
| `docs/evidence/polish/flux-390.jpg` | 47 061 | Local |
| `docs/evidence/polish/flux-768.jpg` | 92 268 | Local |
| `docs/evidence/polish/footer-1440.jpg` | 96 078 | Local |
| `docs/evidence/polish/footer-1920.jpg` | 149 914 | Local |
| `docs/evidence/polish/footer-390.jpg` | 32 613 | Local |
| `docs/evidence/polish/footer-768.jpg` | 53 980 | Local |
| `docs/evidence/polish/full-1024.jpg` | 634 945 | Local |
| `docs/evidence/polish/full-1280.jpg` | 747 913 | Local |
| `docs/evidence/polish/full-1440.jpg` | 845 051 | Local |
| `docs/evidence/polish/full-1920.jpg` | 1 058 461 | Local |
| `docs/evidence/polish/full-320.jpg` | 402 531 | Local |
| `docs/evidence/polish/full-360.jpg` | 421 176 | Local |
| `docs/evidence/polish/full-390.jpg` | 437 265 | Local |
| `docs/evidence/polish/full-768.jpg` | 586 181 | Local |
| `docs/evidence/polish/hero-1440.jpg` | 135 365 | Local |
| `docs/evidence/polish/hero-1920.jpg` | 174 388 | Local |
| `docs/evidence/polish/hero-390.jpg` | 59 112 | Local |
| `docs/evidence/polish/hero-768.jpg` | 86 666 | Local |
| `docs/evidence/polish/index.html` | 4 831 | Local |
| `docs/evidence/polish/launch-1440.jpg` | 113 421 | Local |
| `docs/evidence/polish/launch-1920.jpg` | 143 682 | Local |
| `docs/evidence/polish/launch-390.jpg` | 54 266 | Local |
| `docs/evidence/polish/launch-768.jpg` | 113 586 | Local |
| `docs/evidence/polish/menu-390.jpg` | 45 247 | Local |
| `docs/evidence/polish/mobile-01.jpg` | 62 613 | Local |
| `docs/evidence/polish/mobile-02.jpg` | 57 934 | Local |
| `docs/evidence/polish/mobile-03.jpg` | 70 356 | Local |
| `docs/evidence/polish/mobile-04.jpg` | 62 108 | Local |
| `docs/evidence/polish/mobile.webm` | 1 195 753 | Local |
| `docs/evidence/polish/nojs.jpg` | 157 238 | Local |
| `docs/evidence/polish/nowebgl.jpg` | 157 231 | Local |
| `docs/evidence/polish/portfolio-1440.jpg` | 179 317 | Local |
| `docs/evidence/polish/portfolio-390.jpg` | 76 429 | Local |
| `docs/evidence/polish/projects.webm` | 2 511 332 | Local |
| `docs/evidence/polish/reduced.jpg` | 157 238 | Local |
| `docs/evidence/polish/scroll-1440.jpg` | 112 063 | Local |
| `docs/evidence/polish/services-01.jpg` | 102 072 | Local |
| `docs/evidence/polish/services-02.jpg` | 94 063 | Local |
| `docs/evidence/polish/services-03.jpg` | 127 150 | Local |
| `docs/evidence/polish/services-04.jpg` | 89 131 | Local |
| `docs/evidence/polish/services-1440.jpg` | 109 478 | Local |
| `docs/evidence/polish/services-1920.jpg` | 138 661 | Local |
| `docs/evidence/polish/services-390.jpg` | 62 324 | Local |
| `docs/evidence/polish/services-768.jpg` | 85 255 | Local |
| `docs/evidence/polish/services.webm` | 2 368 987 | Local |
| `docs/evidence/polish/shard-1440.jpg` | 77 648 | Local |
| `docs/evidence/polish/shard-1920.jpg` | 105 785 | Local |
| `docs/evidence/polish/shard-390.jpg` | 39 886 | Local |
| `docs/evidence/polish/shard-768.jpg` | 88 610 | Local |
| `docs/evidence/polish/slow.jpg` | 131 028 | Local |
| `docs/evidence/polish/studio.webm` | 3 363 572 | Local |
| `docs/evidence/polish/success-1440.jpg` | 62 293 | Local |
| `docs/evidence/polish/success-390.jpg` | 33 556 | Local |

### Render regenerável

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `assets/3d-source/studio.png` | 2 312 264 | Local |

### Coleção legada opcional

Os 22 ficheiros são rastreados e pertencem à versão antiga. Os maiores são os designs de Vault e Boni e as duas imagens de iluminação. O SVG antigo reinoweb-logo.svg é distinto do recurso oficial public/brand/reino-web-logo.svg. Manter os originais de marca no arquivo. Evitar regras de exclusão em public. Uma retirada futura deve ser explícita e acompanhada de verificação de links externos ou redirecionamentos, se aplicável.

| Caminho | Bytes | Git |
| --- | ---: | --- |
| `public/images/arrow-bottom.svg` | 653 | Rastreado |
| `public/images/arrow-right-up.svg` | 1 667 | Rastreado |
| `public/images/brick-mask1.svg` | 2 038 | Rastreado |
| `public/images/brick-mask2.svg` | 2 343 | Rastreado |
| `public/images/brick-with-mask.webp` | 3 394 | Rastreado |
| `public/images/brick-with-mask2.webp` | 3 712 | Rastreado |
| `public/images/close-icon.svg` | 636 | Rastreado |
| `public/images/Design-BoniBarbershop.png` | 853 977 | Rastreado |
| `public/images/DesignVault.png` | 5 003 980 | Rastreado |
| `public/images/dribble-icon.svg` | 1 989 | Rastreado |
| `public/images/email-icon.svg` | 600 | Rastreado |
| `public/images/github-icon.svg` | 2 052 | Rastreado |
| `public/images/image-hero.png` | 27 166 | Rastreado |
| `public/images/image1-about.svg` | 6 413 | Rastreado |
| `public/images/image2-about.svg` | 9 163 | Rastreado |
| `public/images/image3-about.svg` | 2 688 | Rastreado |
| `public/images/instagram-icon.svg` | 2 337 | Rastreado |
| `public/images/light-about.webp` | 1 276 982 | Rastreado |
| `public/images/light-services.webp` | 871 604 | Rastreado |
| `public/images/menu-icon.svg` | 573 | Rastreado |
| `public/images/phone-icon.svg` | 1 534 | Rastreado |
| `public/images/reinoweb-logo.svg` | 2 365 | Rastreado |

## Remoção opcional de artefactos regeneráveis

Nenhuma remoção é necessária para integrar as alterações. Os tamanhos das caches são uma fotografia do momento da auditoria.

- `node_modules/` (444,01 MB), `.next/` (247,87 MB), `next-env.d.ts` e `tsconfig.tsbuildinfo` já estão ignorados. Manter enquanto o ambiente estiver em uso. Só limpar para recuperar espaço, com servidores parados e dependências disponíveis para reinstalação.
- A pasta temporária externa `%TEMP%/reino-qa` ocupa cerca de 2,85 GB. Não afeta o Git. As cópias baseline e polished ocupam 551,89 e 587,79 MB. A segunda serve a revisão na porta 3198. A cache phase3-build-cache ocupa 188,97 MB. São candidatas a limpeza depois da revisão e de parar o servidor respetivo.
- O Blender portátil descomprimido ocupa 1,06 GB e o ZIP 405,14 MB. Recomendo manter uma cópia utilizável, a pasta geometry e os auxiliares de QA até confirmar a reprodução dos modelos e dos testes. Não eliminar a pasta temporária em bloco. Nunca tratar .git como cache.

## Verificações antes de autorizar a integração

1. Confirmar o destino do arquivo e se a coleção legada será mantida em public. Até lá, manter todos os originais no lugar.
2. Após autorização, copiar e validar o arquivo, registar como restaurar os links e rever separadamente os caminhos rastreados. O .gitignore não altera o índice nem protege ficheiros locais de uma limpeza forçada.
3. Verificar os novos ficheiros essenciais, a migração anterior e o diff preparado. Não usar uma inclusão forçada ou uma retirada global do índice.
4. Repetir instalação limpa, tipos, lint, build e inspeção das rotas a partir do conjunto efetivamente preparado. Confirmar o estado remoto de master imediatamente antes da integração autorizada.
