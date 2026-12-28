// Homepage copy and images, kept separate from the UI so it can later come
// from a Sanity "homePage" document. The copy is general sample text: it makes
// no claims about the bakery's history, location, ingredients or reviews.

export const homeContent = {
  hero: {
    eyebrow: "Artisan bakery",
    title: "Baked with care,",
    titleAccent: "made to be shared.",
    intro:
      "Crusty sourdough, buttery pastries and cakes worth celebrating. Browse the menu, then get in touch to place your order.",
    image: {
      src: "/images/home/hero-sourdough-loaves-960.webp",
      srcSet:
        "/images/home/hero-sourdough-loaves-640.webp 640w, /images/home/hero-sourdough-loaves-768.webp 768w, /images/home/hero-sourdough-loaves-960.webp 960w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/home/hero-sourdough-loaves-640.avif 640w, /images/home/hero-sourdough-loaves-768.avif 768w, /images/home/hero-sourdough-loaves-960.avif 960w",
      width: 960,
      height: 1200,
      alt: "Freshly baked sourdough loaves cooling on a wire rack in warm light",
    },
  },
  welcome: {
    eyebrow: "Welcome to Crumb & Bloom",
    title: "Good bread, sweet moments and a warm welcome",
    body: [
      "Crumb & Bloom is a neighbourhood bakery built around simple pleasures: a crackling crust, delicate buttery layers and a slice of something sweet.",
      "Our menu brings together everyday loaves and special-occasion treats, each made with care and meant to be enjoyed fresh.",
    ],
    image: {
      src: "/images/home/welcome-kneading-dough-1024.webp",
      srcSet:
        "/images/home/welcome-kneading-dough-640.webp 640w, /images/home/welcome-kneading-dough-800.webp 800w, /images/home/welcome-kneading-dough-1024.webp 1024w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/home/welcome-kneading-dough-640.avif 640w, /images/home/welcome-kneading-dough-800.avif 800w, /images/home/welcome-kneading-dough-1024.avif 1024w",
      width: 1024,
      height: 682,
      alt: "Hands kneading a ball of dough on a flour-covered surface",
    },
  },
  featured: {
    eyebrow: "From the oven",
    title: "Featured bakes",
    intro: "A few of the breads, pastries and cakes you can order from Crumb & Bloom.",
  },
  ordering: {
    eyebrow: "How to order",
    title: "Ordering is simple",
    steps: [
      {
        title: "Browse the menu",
        text: "Take a look at what is on offer and choose your favourites.",
      },
      {
        title: "Get in touch",
        text: "Send us your order and any questions through our contact page.",
      },
      {
        title: "Confirm the details",
        text: "We will confirm availability, pricing and timing with you.",
      },
    ],
    panelTitle: "Ready to place an order?",
    panelText: "Get in touch and we will take it from there.",
  },
};
