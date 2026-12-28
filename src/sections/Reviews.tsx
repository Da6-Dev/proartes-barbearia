import { site } from "../data/site.ts";
import { TextLink } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Reviews() {
  const { score, count, checkedAt } = site.rating;
  return (
    <section id="avaliacoes" className="overflow-clip pt-10 pb-section">
      <div className="glow">
        <Photo name="luzes" sizes="(width >= 64rem) 60vw, 100vw" className="glow-photo" />
        <div className="page glow-copy">
          <h2 className="label">
            Nota {score} em {count} avaliações no Google
          </h2>
          <blockquote className="title-lg mt-5 max-w-[13ch]">“{site.featuredReview}”</blockquote>
        </div>
      </div>
      <div className="page">
        <ul className="grid gap-x-12 md:grid-cols-3">
          {site.reviews.map((review) => (
            <li key={review} className="border-t border-border py-7">
              <blockquote className="max-w-prose text-xl text-pretty">“{review}”</blockquote>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-muted text-pretty">
          Trechos de avaliações públicas de clientes, consultadas em {checkedAt}.{" "}
          <TextLink href={site.mapsUrl} event="rota_click" placement="avaliacoes" external>
            Ver no Google Maps
          </TextLink>
        </p>
      </div>
    </section>
  );
}
