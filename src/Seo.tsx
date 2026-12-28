import { site } from "./data/site.ts";

export type SeoProps = {
  title: string;
  description: string;
  indexable: boolean;
  path?: string;
  siteUrl: string | undefined;
};

function localBusiness(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: site.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.jpg`,
    telephone: site.phone.e164,
    hasMap: site.mapsUrl,
    sameAs: [site.instagram.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: "BR",
    },
    ...(site.openingHours.length > 0 && {
      openingHoursSpecification: site.openingHours.map(({ days, opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days,
        opens,
        closes,
      })),
    }),
  };
}

export function Seo({ title, description, indexable, path, siteUrl }: SeoProps) {
  const url = siteUrl && path ? `${siteUrl}${path}` : undefined;
  const image = siteUrl && `${siteUrl}/og-image.jpg`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#0E0E0F" />
      {!(siteUrl && indexable) && <meta name="robots" content="noindex, follow" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      {image && (
        <>
          <meta property="og:image" content={image} />
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="Emblema da PRÓArtes Barbearia ao lado da foto de um barbeiro cortando o cabelo de um menino"
          />
          <meta name="twitter:image" content={image} />
        </>
      )}
      <meta name="twitter:card" content="summary_large_image" />
      {siteUrl && indexable && path === "/" && (
        <script type="application/ld+json">{JSON.stringify(localBusiness(siteUrl))}</script>
      )}
    </>
  );
}
