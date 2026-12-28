import type { PhotoName } from "./photos.ts";

export type Service = {
  name: string;
  photo: PhotoName;
  description: string;
  /** Preencha quando o cliente confirmar. Ex.: "R$ 40" */
  price?: string;
  /** Ex.: "30 min" */
  duration?: string;
};

type OpeningHours = {
  /** Texto exibido. Ex.: "Terça a sexta" */
  label: string;
  /** Dias no padrão schema.org. Ex.: ["Tuesday", "Wednesday"] */
  days: string[];
  opens: string;
  closes: string;
};

type Site = {
  name: string;
  shortName: string;
  phone: { display: string; e164: string };
  whatsappUrl: string;
  address: {
    street: string;
    district: string;
    city: string;
    state: string;
    postalCode: string;
  };
  mapsUrl: string;
  instagram: { handle: string; url: string };
  rating: { score: string; count: number; checkedAt: string };
  featuredReview: string;
  reviews: string[];
  services: Service[];
  /** Vazio até o cliente confirmar. Quando preenchido, aparece no contato e no JSON-LD. */
  openingHours: OpeningHours[];
  /** Vazio até o cliente confirmar. Ex.: "Pix, cartão e dinheiro" */
  paymentMethods?: string;
  /** Dados legais do rodapé e da política de privacidade. */
  legal: { companyName?: string; cnpj?: string; email?: string };
};

export const site: Site = {
  name: "PRÓArtes Barbearia Santos Dumont",
  shortName: "PRÓArtes",
  phone: { display: "(35) 98433-2684", e164: "+5535984332684" },
  whatsappUrl:
    "https://wa.me/5535984332684?text=Oi!%20Vi%20o%20site%20e%20queria%20tirar%20uma%20d%C3%BAvida.",
  address: {
    street: "Rua Arnaldino de Souza, 103",
    district: "Santos Dumont",
    city: "Itajubá",
    state: "MG",
    postalCode: "37504-104",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=PR%C3%93Artes%20Barbearia%20Santos%20Dumont%2C%20Itajub%C3%A1%20-%20MG",
  instagram: {
    handle: "@luiz_paulo_de_oliveira",
    url: "https://www.instagram.com/luiz_paulo_de_oliveira/",
  },
  rating: { score: "4,8", count: 57, checkedAt: "dezembro de 2026" },
  featuredReview: "Meu filho só corta cabelo com eles.",
  reviews: [
    "Barbearia muito top, atendimento excepcional, ótimas pessoas. Corto meu cabelo e dos meus filhos lá a mais de 10 anos.",
    "Excelente atendimento. Os melhores da cidade.",
    "Salão top super recomendo",
  ],
  services: [
    { name: "Corte", photo: "corte", description: "Social, degradê ou do jeito que você pedir." },
    {
      name: "Corte infantil",
      photo: "infantil",
      description: "Tem até capa de super-herói para os pequenos.",
    },
    { name: "Desenho", photo: "desenho", description: "Linhas e riscos na lateral do cabelo." },
  ],
  openingHours: [
    {
      label: "Segunda a sexta",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:45",
    },
    { label: "Sábado", days: ["Saturday"], opens: "08:00", closes: "17:00" },
  ],
  legal: {},
};
