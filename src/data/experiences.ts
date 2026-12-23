export interface GuestExperience {
  id: number;
  name: string;
  stay: string;
  date: string;
  rating: number;
  review: string;
}

export const experiencesContent = {
  eyebrow: "MAKE IT YOURS",
  title: "Experiences",
  lead: "Moments that stay",
  accent: " with you.",
  description:
    "The most meaningful stories are told by the people who experience them.",
  footerTitle: "Your story belongs here.",
  footerLabel: "THE AURELLE EXPERIENCE",
};

export const experiences: GuestExperience[] = [
  {
    id: 1,
    name: "Alexander Morgan",
    stay: "Presidential Suite",
    date: "October 2026",
    rating: 5,
    review:
      "An exceptional experience from beginning to end. The attention to detail, the beautiful interiors and the warmth of the staff made our stay truly unforgettable.",
  },
  {
    id: 2,
    name: "Isabella Laurent",
    stay: "Executive Suite",
    date: "September 2026",
    rating: 5,
    review:
      "A beautiful escape from the everyday. Every corner felt thoughtfully designed, the atmosphere was wonderfully peaceful and the entire experience felt effortless.",
  },
  {
    id: 3,
    name: "Oliver Bennett",
    stay: "Deluxe Room",
    date: "August 2026",
    rating: 5,
    review:
      "From the welcome to the final morning, everything was beautifully considered. The dining, the comfort and the hospitality made this a place we would happily return to.",
  },
];
