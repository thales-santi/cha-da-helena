import type { DiaperSize } from "@/generated/prisma/client";

export const EVENT = {
  babyName: "Helena",
  date: "18 de julho de 2026",
  time: "A partir das 16h",
  venue: "Casa de campo do Clube do Sindicato dos Metalúrgicos",
  address: "MG-050 - Serra Verde",
  mapsUrl: "https://maps.google.com/?q=Casa+de+campo+do+Clube+do+Sindicato+dos+Metalurgicos+MG-050+Serra+Verde",
};

export const DIAPER_GOALS: Record<DiaperSize, number | null> = {
  RN: 7,
  P: 15,
  M: 30,
  G: 25,
  GG: null,
};

export const DIAPER_ORDER: DiaperSize[] = ["RN", "P", "M", "G", "GG"];

export const DIAPER_LABELS: Record<DiaperSize, string> = {
  RN: "RN (Recém-nascido)",
  P: "P (Pequeno)",
  M: "M (Médio)",
  G: "G (Grande)",
  GG: "GG (Extra grande)",
};

export const GIFT_ITEMS = [
  { id: "lenco-umedecido", label: "Lenços umedecidos", suggestedValue: 25 },
  { id: "pomada", label: "Pomada para assaduras", suggestedValue: 30 },
  { id: "roupinha", label: "Roupinha (body/macacão)", suggestedValue: 60 },
  { id: "algodao", label: "Algodão / cotonetes de bebê", suggestedValue: 20 },
  { id: "sabonete", label: "Sabonete líquido/shampoo neutro", suggestedValue: 35 },
  { id: "fralda-gg", label: "Pacote de fralda GG", suggestedValue: 45 },
];
