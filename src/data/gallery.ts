export interface GalleryImage {
  src: string;
  alt: string;
  label: string;
  gridColumn: string;
  gridRow: string;
  direction: number;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/gallery-01.png",
    alt: "AURELLE hotel and its architecture",
    label: "THE PROPERTY",
    gridColumn: "1 / 8",
    gridRow: "1 / 9",
    direction: -65,
  },
  {
    src: "/images/gallery/gallery-02.png",
    alt: "AURELLE hospitality and guest welcome",
    label: "THE WELCOME",
    gridColumn: "8 / 13",
    gridRow: "1 / 5",
    direction: 65,
  },
  {
    src: "/images/gallery/gallery-03.png",
    alt: "AURELLE hotel interiors",
    label: "THE INTERIORS",
    gridColumn: "8 / 13",
    gridRow: "5 / 9",
    direction: 65,
  },
  {
    src: "/images/gallery/gallery-04.png",
    alt: "AURELLE hotel experience",
    label: "THE EXPERIENCE",
    gridColumn: "1 / 13",
    gridRow: "9 / 13",
    direction: -65,
  },
];

export const galleryContent = {
  eyebrow: "A CLOSER LOOK",
  title: "Gallery",
  lead: "A place to",
  accent: " remember.",
  description:
    "A glimpse into the spaces, people and moments that make every stay at AURELLE special.",
  footerTitle: "Beyond the ordinary.",
};
