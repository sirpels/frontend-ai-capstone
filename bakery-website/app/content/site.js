// Site-wide business details for Crumb & Bloom.
//
// A value of `null` means the owner has not confirmed it yet. Components show
// a clearly labelled placeholder instead of inventing a value.
//
// These fields are shaped like a future Sanity "siteSettings" document, so a
// build-time loader can replace this file without changing the components.

export const site = {
  name: "Crumb & Bloom",
  tagline: "Artisan breads, pastries and cakes, made with care.",
  contact: {
    address: null,
    phone: null,
    email: null,
    openingHours: null,
  },
  // Ordering buttons link to the Contact page until a number is configured.
  whatsappNumber: null,
  socialLinks: [
    { platform: "Instagram", url: null },
    { platform: "Facebook", url: null },
  ],
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Contact", to: "/contact" },
];

export const developerCredit = "Designed & Built by sirpelzbuilds";

// The developer who designed and built this portfolio project. These are
// sirpelzbuilds' own contact details and accounts, not the bakery's: the
// bakery's details above stay unconfirmed (null).
export const developer = {
  name: "sirpelzbuilds",
  phone: {
    display: "+234 906 346 4922",
    href: "tel:+2349063464922",
  },
  whatsappUrl: "https://wa.me/2349063464922",
  socialLinks: [
    { platform: "Instagram", handle: "@sirpelz_builds", url: "https://www.instagram.com/sirpelz_builds/" },
    { platform: "X", handle: "@sirpelzbuilds", url: "https://x.com/sirpelzbuilds" },
  ],
};
