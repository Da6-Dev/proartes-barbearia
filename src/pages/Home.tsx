import { Art } from "../sections/Art.tsx";
import { Booking } from "../sections/Booking.tsx";
import { Faq } from "../sections/Faq.tsx";
import { Gallery } from "../sections/Gallery.tsx";
import { Hero } from "../sections/Hero.tsx";
import { Location } from "../sections/Location.tsx";
import { Reviews } from "../sections/Reviews.tsx";
import { Services } from "../sections/Services.tsx";
import { Layout } from "../ui/Layout.tsx";

export function Home() {
  return (
    <Layout>
      <Hero />
      <div className="checker" />
      <Art />
      <Services />
      <Reviews />
      <Gallery />
      <Location />
      <Faq />
      <div className="checker" />
      <Booking />
    </Layout>
  );
}
