/**
 * Fotos ILUSTRATIVAS (Unsplash), só para apresentar o site ao cliente.
 * Nenhuma mostra a barbearia, o dono ou clientes reais. Ao trocar pelas fotos
 * verdadeiras, mude para false. Enquanto for true, o site sai com noindex.
 */
export const photosAreDemo = true;

/** Arquivos em public/img/<nome>-<largura>.webp. width/height são os do maior. */
export const photos = {
  hero: {
    widths: [800, 1400],
    height: 2100,
    alt: "Barbeiro tatuado passa a máquina no cabelo de um menino",
  },
  estilo: {
    widths: [700, 1200],
    height: 1500,
    alt: "Homem sorri com o cabelo alto e riscos desenhados na lateral",
  },
  corte: {
    widths: [600, 900],
    height: 1125,
    alt: "Mãos do barbeiro acertam um degradê com a máquina",
  },
  infantil: {
    widths: [600, 900],
    height: 1125,
    alt: "Menino de topete sentado na cadeira da barbearia",
  },
  desenho: {
    widths: [600, 900],
    height: 1125,
    alt: "Linhas desenhadas com máquina na lateral do cabelo",
  },
  luzes: {
    widths: [800, 1600],
    height: 1063,
    alt: "Três cadeiras de barbeiro sob lâmpadas, com parede de tijolos",
  },
  barbeiro: {
    widths: [600, 900],
    height: 1200,
    alt: "Barbeiro de boné faz o acabamento de um cliente",
  },
  moicano: { widths: [800, 1600], height: 1067, alt: "Corte moicano com degradê, visto de lado" },
  maquina: {
    widths: [600, 900],
    height: 1200,
    alt: "Máquina, pente, pincel e pomada sobre a bancada",
  },
  loiro: {
    widths: [800, 1200],
    height: 800,
    alt: "Navalha no acabamento da nuca de um cabelo descolorido",
  },
  risco: {
    widths: [800, 1600],
    height: 1067,
    alt: "Homem de barba cheia com linhas desenhadas no cabelo",
  },
  salao: { widths: [700, 1200], height: 1800, alt: "Cadeira de barbeiro preta sobre piso xadrez" },
} satisfies Record<string, { widths: [number, number]; height: number; alt: string }>;

export type PhotoName = keyof typeof photos;
