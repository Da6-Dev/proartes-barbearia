import type { PhotoName } from "../data/photos.ts";
import { site } from "../data/site.ts";
import { TextLink } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

const wall: { photo: PhotoName; wide?: boolean }[] = [
  { photo: "barbeiro" },
  { photo: "moicano", wide: true },
  { photo: "maquina" },
  { photo: "loiro" },
  { photo: "risco", wide: true },
];

export function Gallery() {
  return (
    <section id="fotos" className="pb-section">
      <div className="page">
        <h2 className="title-lg">Manda pro amigo da régua</h2>
      </div>
      <ul className="wall">
        {wall.map(({ photo, wide }) => (
          <li key={photo} className={wide ? "wall-wide" : undefined}>
            <Photo
              name={photo}
              sizes={wide ? "(width >= 64rem) 50vw, 100vw" : "(width >= 64rem) 25vw, 50vw"}
              className="h-full w-full object-cover"
            />
          </li>
        ))}
      </ul>
      <p className="page mt-8 text-lg">
        <TextLink href={site.instagram.url} event="instagram_click" placement="fotos" external>
          Ver mais no Instagram
        </TextLink>
      </p>
    </section>
  );
}
