import { site } from "../data/site.ts";
import { CallButton, WhatsAppButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Hero() {
  return (
    <section className="hero">
      <Photo name="hero" sizes="(width >= 64rem) 55vw, 100vw" className="hero-photo" eager />
      <div className="page hero-copy">
        <h1 className="title-hero">
          A favor <br />
          do seu <br />
          <span className="text-accent">estilo!</span>
        </h1>
        <p className="mt-7 max-w-[30rem] text-lg text-pretty">
          Corte para adulto e criança no Santos Dumont, em Itajubá. Nota {site.rating.score} no
          Google.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <WhatsAppButton placement="hero" />
          <CallButton placement="hero" />
        </div>
      </div>
    </section>
  );
}
