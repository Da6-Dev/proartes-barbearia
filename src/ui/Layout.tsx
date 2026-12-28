import type { ReactNode } from "react";
import { photosAreDemo } from "../data/photos.ts";
import { site } from "../data/site.ts";
import { PhoneLink, TextLink, WhatsAppButton } from "./links.tsx";

const home = import.meta.env.BASE_URL;

const sections = [
  { href: `${home}#servicos`, label: "Serviços" },
  { href: `${home}#avaliacoes`, label: "Avaliações" },
  { href: `${home}#fotos`, label: "Fotos" },
  { href: `${home}#endereco`, label: "Como chegar" },
  { href: `${home}#duvidas`, label: "Dúvidas" },
];

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-bg pt-[env(safe-area-inset-top)]">
      <div className="page flex h-17 items-center justify-between gap-4">
        <a href={home} className="wordmark">
          {site.shortName}
        </a>
        <nav aria-label="Seções" className="ml-auto hidden lg:block">
          <ul className="flex gap-2">
            {sections.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppButton placement="topo" compact>
          WhatsApp
        </WhatsAppButton>
      </div>
    </header>
  );
}

function Footer() {
  const { address, legal } = site;
  return (
    <footer className="border-t border-border pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))]">
      <div className="page grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-2">
          <p className="wordmark">{legal.companyName ?? site.name}</p>
          {legal.cnpj && <p className="text-muted">CNPJ {legal.cnpj}</p>}
          <address className="text-muted not-italic">
            {address.street}, {address.district}
            <br />
            {address.city} - {address.state}, {address.postalCode}
          </address>
        </div>
        <nav aria-label="Rodapé">
          <ul>
            {sections.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="footer-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          <li>
            <PhoneLink placement="rodape" />
          </li>
          <li>
            <TextLink href={site.instagram.url} event="instagram_click" placement="rodape" external>
              Instagram
            </TextLink>
          </li>
          <li>
            <a href={`${home}privacidade/`} className="footer-link">
              Política de Privacidade
            </a>
          </li>
        </ul>
      </div>
      {photosAreDemo && (
        <p className="page mt-10 text-muted" data-demo-photos>
          Fotos ilustrativas, usadas só nesta apresentação.
        </p>
      )}
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
