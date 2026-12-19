# Reino Web

Site em português europeu com Next.js App Router, React, Tailwind CSS e duas cenas 3D. A homepage está em `app/page.tsx` e a galeria em `app/portfolio/page.tsx`. As duas usam os projetos de `app/portfolio/projects.ts`.

## Executar e validar

Usar npm com o `package-lock.json` do projeto. O ambiente verificado foi Node.js 26.x e npm 11. Para desenvolvimento, executar `npm ci` e `npm run dev`. Parar o servidor de desenvolvimento antes de compilar na mesma pasta, pois ambos escrevem em `.next`.

```sh
npm ci
npm audit
npx tsc --noEmit
npm run lint
npm run build
npm run start -- -H 127.0.0.1 -p 3197
```

O build precisa de acesso ao Google Fonts para o `next/font` obter Manrope e Space Grotesk. A aplicação não exige variáveis de ambiente próprias. O [formulário](src/sections/Contact/ContactForm.tsx) utiliza os IDs de serviço e modelo e a [chave pública do EmailJS](https://www.emailjs.com/docs/faq/is-it-okay-to-expose-my-public-key/). Esses valores são visíveis no browser. Nunca incluir chaves privadas no cliente ou em `NEXT_PUBLIC_*`. Confirmar as origens permitidas no EmailJS para o domínio final. Intercetar os pedidos nos testes para evitar emails reais.

## Publicar na Vercel

1. Consultar o [relatório de produção](docs/PROGRESS.md). Na branch local `redesign/reino-web-v2`, rever `git status -sb`, `git diff` e `git log --oneline origin/master..HEAD`. Guardar as correções num novo commit sobre `b9477df`, incluindo os dois manifestos, a remoção de `app/lab/hero/page.tsx`, o gerador do poster e a documentação.
2. Atualizar as referências com `git fetch origin` e confirmar que a branch remota não divergiu. Enviar a branch com `git push origin redesign/reino-web-v2` e abrir um novo PR para `master`. Confirmar no GitHub que o SHA da ponta coincide com `git rev-parse HEAD`. A pré-visualização deve incluir o redesign e a correção de segurança.
3. Na Vercel, verificar a [ligação Git](https://vercel.com/docs/git) a `OBitencourt/reino_web` e, em Settings → Environments → Production, a branch `master`. Usar a raiz do repositório, preset Next.js, [Node 26.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), npm com o lockfile, `npm run build` e diretório de saída automático. Verificar se algum [Ignored Build Step](https://vercel.com/docs/builds/configure-a-build) personalizado ignora as alterações. Não há `vercel.json`, `.vercelignore` ou workflow no repositório a impedir o deployment.
4. Rever o Preview, integrar o PR e comparar o SHA de **Source** do novo deployment de Production com a primeira coluna de `git ls-remote origin refs/heads/master`. O SHA final depende da integração. Repetir um deployment antigo reutiliza o código antigo. Confirmar o estado **Ready**, a associação do domínio e o desaparecimento do aviso de segurança.
5. Conferir Next.js 15.5.31, `/` e `/portfolio` com HTTP 200 e `/lab/hero` com 404. Os 118 kB da homepage são uma referência local. Verificar Flux e Shard, as quatro etapas do Processo, as cenas da Hero e do Sobre, a navegação móvel e o contacto. Se o deployment falhar, guardar a mensagem final dos logs e o SHA antes de repetir.

A revisão do código e dos ficheiros rastreados não identificou credenciais privadas. As variáveis armazenadas no painel e os logs privados não foram inspecionados. Se houve segredos disponíveis a uma versão vulnerável exposta, rever os logs e rodar esses segredos após corrigir a produção, conforme o [boletim da Vercel](https://vercel.com/kb/bulletin/react2shell).
