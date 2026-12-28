import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { photosAreDemo } from "./data/photos.ts";
import { Home } from "./pages/Home.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { Privacy } from "./pages/Privacy.tsx";
import { Seo, type SeoProps } from "./Seo.tsx";

export type PageId = "home" | "privacy" | "notFound";

const pages: Record<PageId, { body: ReactElement; seo: Omit<SeoProps, "siteUrl"> }> = {
  home: {
    body: <Home />,
    seo: {
      path: "/",
      title: "PRÓArtes Barbearia Santos Dumont | Barbearia em Itajubá",
      description:
        "Corte para adulto e criança e desenho no cabelo no bairro Santos Dumont, em Itajubá - MG. Atendimento por ordem de chegada. Nota 4,8 no Google.",
      // A demonstração com fotos ilustrativas não deve aparecer no Google.
      indexable: !photosAreDemo,
    },
  },
  privacy: {
    body: <Privacy />,
    seo: {
      path: "/privacidade/",
      title: "Política de Privacidade | PRÓArtes Barbearia",
      description:
        "O site da PRÓArtes Barbearia não usa cookies nem formulários. Veja o que acontece com seus dados aqui e nos links externos.",
      indexable: false,
    },
  },
  notFound: {
    body: <NotFound />,
    seo: {
      title: "Página não encontrada | PRÓArtes Barbearia",
      description: "Esta página não existe. Volte ao início ou veja como chegar.",
      indexable: false,
    },
  },
};

export function render(page: PageId, siteUrl: string | undefined) {
  const { body, seo } = pages[page];
  return {
    head: renderToStaticMarkup(<Seo {...seo} siteUrl={siteUrl} />),
    body: renderToStaticMarkup(body),
  };
}
