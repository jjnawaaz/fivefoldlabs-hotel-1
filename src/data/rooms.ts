export interface Room {
  number: string;
  name: string;
  category: string;
  description: string;
  mainImage: string;
  bathroomImage: string;
  priceLabel: string;
  facilities?: string[];
}

export const rooms: Room[] = [
  {
    number: "01",
    name: "Deluxe Room",
    category: "Deluxe",
    description:
      "An intimate retreat designed around comfort and understated elegance. Thoughtful details and a warm atmosphere create a space to unwind and feel at home.",
    mainImage: "/images/rooms/deluxe/deluxe-01.png",
    bathroomImage: "/images/rooms/deluxe/deluxe-02.png",
    priceLabel: "Rates on request",
  },
  {
    number: "02",
    name: "Executive Suite",
    category: "Executive",
    description:
      "A more generous expression of the AURELLE experience. Refined interiors and a sense of space create an inviting setting for both relaxation and longer stays.",
    mainImage: "/images/rooms/executive/executive-01.png",
    bathroomImage: "/images/rooms/executive/executive-02.png",
    priceLabel: "Rates on request",
  },
  {
    number: "03",
    name: "Presidential Suite",
    category: "Presidential",
    description:
      "Our signature expression of luxury. An exceptional retreat where elegance, space and carefully considered details come together for a memorable stay.",
    mainImage: "/images/rooms/presidential/presidential-01.png",
    bathroomImage: "/images/rooms/presidential/presidential-02.png",
    priceLabel: "Rates on request",
  },
];

export const roomsContent = {
  eyebrow: "ACCOMMODATION",
  title: "Spaces made for",
  titleAccent: "extraordinary stays.",
  description:
    "Discover a collection of thoughtfully designed rooms and suites, each offering its own expression of comfort, character and quiet luxury.",
  footerSignature: "Find your own kind of comfort.",
  footerLabel: "THE ART OF RESTFUL LIVING",
  bedroomLabel: "BEDROOM",
  bathroomLabel: "BATHROOM",
  facilitiesLabel: "ROOM FACILITIES",
  enquiryAction: "ENQUIRE NOW",
};