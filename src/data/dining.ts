export interface DiningImage {
  src: string;
  label: string;
  detail: string;
  direction: "left" | "right";
  gridColumn: string;
  gridRow: string;
}

export const diningImages: DiningImage[] = [
  {
    src: "/images/dining/dining-01.png",
    label: "THE RESTAURANT",
    detail: "An atmosphere made for lingering.",
    direction: "left",
    gridColumn: "1 / 7",
    gridRow: "1 / 9",
  },
  {
    src: "/images/dining/dining-02.png",
    label: "SIGNATURE CUISINE",
    detail: "Thoughtfully composed, beautifully served.",
    direction: "right",
    gridColumn: "7 / 13",
    gridRow: "1 / 6",
  },
  {
    src: "/images/dining/dining-03.png",
    label: "CRAFT & CREATION",
    detail: "The artistry behind every plate.",
    direction: "right",
    gridColumn: "7 / 10",
    gridRow: "6 / 10",
  },
  {
    src: "/images/dining/dining-04.png",
    label: "THE ART OF THE TABLE",
    detail: "Every detail has its place.",
    direction: "right",
    gridColumn: "10 / 13",
    gridRow: "6 / 10",
  },
  {
    src: "/images/dining/dining-05.png",
    label: "A SWEET FINISH",
    detail: "A little indulgence, perfectly served.",
    direction: "left",
    gridColumn: "1 / 5",
    gridRow: "9 / 13",
  },
  {
    src: "/images/dining/dining-06.png",
    label: "PRIVATE MOMENTS",
    detail: "Dining worth remembering.",
    direction: "right",
    gridColumn: "5 / 13",
    gridRow: "10 / 13",
  },
];

export const diningContent = {
  eyebrow: "AT THE TABLE",
  title: "Dining",
  lead: "A quieter kind of",
  accent: " indulgence.",
  description:
    "Thoughtful flavours, beautiful surroundings and moments that deserve to be savoured.",
  footerTitle: "Every meal, an occasion.",
  footerLabel: "THE AURELLE DINING EXPERIENCE",
};
