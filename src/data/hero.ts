export interface HeroSlide {
  src: string;
  alt: string;
  leftEyebrow: string;
  leftTitle: string;
  leftAccent: string;
  leftEnding: string;
  leftDescription: string;
  rightEyebrow: string;
  rightDescription: string;
}

export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero/hero-01.jpg",
    alt: "Luxury hotel exterior",
    leftEyebrow: "A WORLD OF ELEGANCE",
    leftTitle: "Experience",
    leftAccent: "timeless",
    leftEnding: "luxury.",
    leftDescription:
      "Discover a destination where exceptional hospitality, refined architecture and unforgettable experiences come together.",
    rightEyebrow: "THE ART OF HOSPITALITY",
    rightDescription:
      "An extraordinary escape designed around your comfort, with every detail thoughtfully curated to create lasting memories.",
  },
  {
    src: "/images/hero/hero-02.jpg",
    alt: "Elegant hotel suite",
    leftEyebrow: "EXCEPTIONAL COMFORT",
    leftTitle: "A place to",
    leftAccent: "unwind",
    leftEnding: "and belong.",
    leftDescription:
      "Discover thoughtfully designed spaces where timeless elegance meets the comfort of feeling at home.",
    rightEyebrow: "REFINED LIVING",
    rightDescription:
      "Every suite is a private sanctuary, designed with carefully selected details and exceptional attention to comfort.",
  },
  {
    src: "/images/hero/hero-03.jpg",
    alt: "Luxury hotel swimming pool",
    leftEyebrow: "A MOMENT OF SERENITY",
    leftTitle: "Find your",
    leftAccent: "own",
    leftEnding: "escape.",
    leftDescription:
      "Slow down, disconnect from the ordinary and discover a peaceful retreat created around you.",
    rightEyebrow: "PURE TRANQUILLITY",
    rightDescription:
      "Immerse yourself in moments of calm, surrounded by beautiful spaces and an atmosphere of complete relaxation.",
  },
  {
    src: "/images/hero/hero-04.jpg",
    alt: "Hotel dining experience",
    leftEyebrow: "A TASTE OF DISTINCTION",
    leftTitle: "Discover",
    leftAccent: "culinary",
    leftEnding: "artistry.",
    leftDescription:
      "Explore memorable dining experiences where carefully crafted flavours meet exceptional hospitality.",
    rightEyebrow: "AN EXPERIENCE TO SAVOUR",
    rightDescription:
      "From intimate moments to remarkable occasions, every dining experience is made to be remembered.",
  },
  {
    src: "/images/hero/hero-05.jpg",
    alt: "Beautiful hotel architecture",
    leftEyebrow: "DESIGNED TO INSPIRE",
    leftTitle: "Beauty in",
    leftAccent: "every",
    leftEnding: "detail.",
    leftDescription:
      "Explore an architectural expression of elegance, where thoughtful design creates an unforgettable destination.",
    rightEyebrow: "TIMELESS BY DESIGN",
    rightDescription:
      "A distinctive destination where architecture, atmosphere and hospitality come together in perfect harmony.",
  },
];

export const heroContent = {
  roomAction: "DISCOVER OUR ROOMS",
  scrollPrompt: "SCROLL TO EXPLORE",
  signature: "Your extraordinary escape",
};
