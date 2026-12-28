import { site } from "../data/site.ts";
import { Photo } from "../ui/Photo.tsx";

export function Services() {
  return (
    <section id="servicos" className="on-light py-section">
      <div className="page">
        <h2 className="title-lg">Na cadeira da PRÓArtes</h2>
        <ul className="services">
          {site.services.map(({ name, photo, description, price, duration }) => (
            <li key={name}>
              <Photo
                name={photo}
                sizes="(width >= 48rem) 30vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
              <h3 className="title-md mt-5">{name}</h3>
              <p className="mt-2 max-w-[22rem] text-lg text-pretty">{description}</p>
              {(price || duration) && (
                <p className="mt-2 text-lg font-bold tabular-nums">
                  {[price, duration].filter(Boolean).join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
