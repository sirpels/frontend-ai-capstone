// Site-wide details for Crumb & Bloom, confirmed by the site owner
// (sirpelzbuilds). The phone, WhatsApp and email are the owner's own.
//
// These fields are shaped like a future Sanity "siteSettings" document, so a
// build-time loader can replace this file without changing the components.

export const site = {
  name: "Crumb & Bloom",
  tagline: "Artisan breads, pastries and cakes, made with care.",
  contact: {
    // There is no physical shop: the bakery lives on screen.
    address: "On Screen",
    phone: { display: "+234 906 346 4922", href: "tel:+2349063464922" },
    whatsapp: { display: "+234 906 346 4922", href: "https://wa.me/2349063464922" },
    email: "oluwapelumiganiyu2@gmail.com",
    openingHours: "Open 24 Hours",
  },
  socialLinks: [
    { platform: "Instagram", handle: "@sirpelz_builds", url: "https://www.instagram.com/sirpelz_builds/" },
    { platform: "X", handle: "@sirpelzbuilds", url: "https://x.com/sirpelzbuilds" },
  ],
};

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Contact", to: "/contact" },
];

export const developerCredit = "Designed & Built by sirpelzbuilds";
