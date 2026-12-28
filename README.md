# Site da PRÓArtes Barbearia Santos Dumont

Landing page estática. React + TypeScript + Tailwind v4, tudo renderizado no build: o navegador recebe HTML e CSS prontos e cerca de 1 KB de JavaScript.

```bash
npm install
npm run dev      # desenvolvimento
npm run lint
npm run build    # tokens, tipos, build e conferência do dist/
npm run preview
```

## Onde mexer

| O quê                                        | Arquivo              |
| :------------------------------------------- | :------------------- |
| Preços, horários, telefone, avaliações, CNPJ | `src/data/site.ts`   |
| Fotos (hoje ilustrativas)                    | `src/data/photos.ts` |
| Cores, fontes, espaçamento                   | `design-tokens.json` |
| Textos das seções                            | `src/sections/`      |
| Título e descrição do Google                 | `src/render.tsx`     |
| Cabeçalhos de segurança                      | `public/_headers`    |

## Publicação

Cada push na `main` publica o site no GitHub Pages (`.github/workflows/pages.yml`).

Esta é uma **demonstração**: as fotos são ilustrativas (Unsplash) e a página sai com `noindex`. Para o site definitivo, troque as fotos, mude `photosAreDemo` para `false` em `src/data/photos.ts` e defina `SITE_URL` com o domínio.
