// Menu categories and products.
//
// Shaped like future Sanity "category" and "product" documents: each product
// references its category by `categoryId`, and `category` holds the display
// label. Prices are intentionally omitted until the owner confirms them.
// Photo credits: see CREDITS.md in the project root.

export const menuCategories = [
  {
    id: "bread",
    title: "Bread",
    description: "Crusty loaves for sharing, toasting and everyday meals.",
  },
  {
    id: "pastries",
    title: "Pastries",
    description: "Flaky, buttery layers that are best enjoyed fresh.",
  },
  {
    id: "sweet-bakes",
    title: "Sweet bakes",
    description: "Comforting sweet treats for any time of day.",
  },
  {
    id: "cakes",
    title: "Cakes",
    description: "Slices and celebration bakes worth sharing.",
  },
];

export const products = [
  {
    id: "country-sourdough",
    name: "Country sourdough",
    categoryId: "bread",
    category: "Bread",
    featured: true,
    description: "A rustic loaf with a crackling crust and a soft, open crumb.",
    image: {
      src: "/images/products/sourdough-loaf-800.webp",
      srcSet:
        "/images/products/sourdough-loaf-480.webp 480w, /images/products/sourdough-loaf-720.webp 720w, /images/products/sourdough-loaf-800.webp 800w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/products/sourdough-loaf-480.avif 480w, /images/products/sourdough-loaf-720.avif 720w, /images/products/sourdough-loaf-800.avif 800w",
      width: 800,
      height: 600,
      alt: "A round sourdough loaf with a scored crust on a wooden board",
    },
  },
  {
    id: "butter-croissants",
    name: "Butter croissants",
    categoryId: "pastries",
    category: "Pastries",
    featured: true,
    description: "Flaky, golden layers that are crisp outside and tender within.",
    image: {
      src: "/images/products/butter-croissants-800.webp",
      srcSet:
        "/images/products/butter-croissants-480.webp 480w, /images/products/butter-croissants-720.webp 720w, /images/products/butter-croissants-800.webp 800w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/products/butter-croissants-480.avif 480w, /images/products/butter-croissants-720.avif 720w, /images/products/butter-croissants-800.avif 800w",
      width: 800,
      height: 600,
      alt: "Rows of golden croissants on baking paper",
    },
  },
  {
    id: "cinnamon-rolls",
    name: "Cinnamon rolls",
    categoryId: "sweet-bakes",
    category: "Sweet bakes",
    featured: true,
    description: "Soft swirls of dough with warm cinnamon spice and a glossy glaze.",
    image: {
      src: "/images/products/cinnamon-rolls-800.webp",
      srcSet:
        "/images/products/cinnamon-rolls-480.webp 480w, /images/products/cinnamon-rolls-720.webp 720w, /images/products/cinnamon-rolls-800.webp 800w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/products/cinnamon-rolls-480.avif 480w, /images/products/cinnamon-rolls-720.avif 720w, /images/products/cinnamon-rolls-800.avif 800w",
      width: 800,
      height: 600,
      alt: "Glazed cinnamon rolls packed closely together",
    },
  },
  {
    id: "apricot-cheesecake",
    name: "Apricot cheesecake",
    categoryId: "cakes",
    category: "Cakes",
    featured: true,
    description: "Creamy cheesecake finished with glazed apricot halves.",
    image: {
      src: "/images/products/apricot-cheesecake-800.webp",
      srcSet:
        "/images/products/apricot-cheesecake-480.webp 480w, /images/products/apricot-cheesecake-720.webp 720w, /images/products/apricot-cheesecake-800.webp 800w",
      // Smaller AVIF versions of the same crops, used where supported.
      avifSrcSet:
        "/images/products/apricot-cheesecake-480.avif 480w, /images/products/apricot-cheesecake-720.avif 720w, /images/products/apricot-cheesecake-800.avif 800w",
      width: 800,
      height: 600,
      alt: "A slice of cheesecake topped with glazed apricot halves",
    },
  },
];

// Products highlighted on the homepage.
export const featuredProducts = products.filter((product) => product.featured);

// Menu categories with their products, skipping any category that is empty.
export const menuSections = menuCategories
  .map((category) => ({
    ...category,
    products: products.filter((product) => product.categoryId === category.id),
  }))
  .filter((section) => section.products.length > 0);
