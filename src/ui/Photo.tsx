import { type PhotoName, photos } from "../data/photos.ts";

type PhotoProps = { name: PhotoName; sizes: string; className?: string; eager?: boolean };

export function Photo({ name, sizes, className, eager }: PhotoProps) {
  const { widths, height, alt } = photos[name];
  const largest = widths[1];
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}img/${name}-${largest}.webp`}
      srcSet={widths
        .map((width) => `${import.meta.env.BASE_URL}img/${name}-${width}.webp ${width}w`)
        .join(", ")}
      sizes={sizes}
      width={largest}
      height={height}
      alt={alt}
      {...(eager ? { fetchPriority: "high" } : { loading: "lazy", decoding: "async" })}
    />
  );
}
