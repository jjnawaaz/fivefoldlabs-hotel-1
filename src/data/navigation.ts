export const sectionIds = {
  home: "home",
  about: "about",
  rooms: "rooms",
  dining: "dining",
  experiences: "experiences",
  gallery: "gallery",
  booking: "booking",
} as const;

export const sectionLinks = {
  home: `#${sectionIds.home}`,
  about: `#${sectionIds.about}`,
  rooms: `#${sectionIds.rooms}`,
  dining: `#${sectionIds.dining}`,
  experiences: `#${sectionIds.experiences}`,
  gallery: `#${sectionIds.gallery}`,
  booking: `#${sectionIds.booking}`,
};

export const mainNavigation = [
  { label: "Home", href: sectionLinks.home },
  { label: "About", href: sectionLinks.about },
  { label: "Rooms & Suites", href: sectionLinks.rooms },
  { label: "Dining", href: sectionLinks.dining },
  { label: "Experiences", href: sectionLinks.experiences },
];

export const footerNavigation = [
  { label: "Home", href: sectionLinks.home },
  { label: "Our Story", href: sectionLinks.about },
  { label: "Rooms & Suites", href: sectionLinks.rooms },
  { label: "Dining", href: sectionLinks.dining },
  { label: "Experiences", href: sectionLinks.experiences },
  { label: "Gallery", href: sectionLinks.gallery },
];

export const navigationContent = {
  openMenu: "Open navigation menu",
  closeMenu: "Close navigation menu",
  bookingLabel: "BOOK YOUR STAY",
};
