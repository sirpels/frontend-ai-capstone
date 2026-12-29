// Copy for the About, Menu and Contact pages, shaped like future Sanity page
// documents.
//
// The copy is general sample text for the owner to review. It describes the
// bakery's approach in broad terms and makes no claims about its founding,
// founders, location, history, awards, suppliers or customer reviews.

export const pageContent = {
  about: {
    metaTitle: "About | Crumb & Bloom",
    metaDescription:
      "Crumb & Bloom is a warm, welcoming bakery focused on fresh bakes, careful craftsmanship and quality.",
    eyebrow: "About us",
    title: "A bakery built on care and craft",
    intro:
      "Crumb & Bloom is a bakery for anyone who loves good bread and a little something sweet. We believe in baking with patience, attention to detail and a real love of the craft.",
    banner: {
      // Wide crop for tablets and desktops, 3:2 crop for phones.
      wideSrcSet:
        "/images/about/about-croissants-wide-1200.webp 1200w, /images/about/about-croissants-wide-1600.webp 1600w",
      src: "/images/about/about-croissants-banner-800.webp",
      srcSet:
        "/images/about/about-croissants-banner-480.webp 480w, /images/about/about-croissants-banner-800.webp 800w",
      width: 800,
      height: 533,
      alt: "Rows of golden, flaky croissants on baking paper",
    },
    approach: {
      eyebrow: "Our approach",
      title: "What matters to us",
      pillars: [
        {
          title: "Fresh bakes",
          text: "Bread, pastries and cakes are at their best when they are fresh, and that is how we think they should be enjoyed.",
        },
        {
          title: "Craftsmanship",
          text: "Good baking cannot be rushed. We believe every step, from mixing and shaping to baking, deserves time and attention.",
        },
        {
          title: "Quality",
          text: "We care about the details, from a golden crust to a tender crumb, because every bake should be one we are proud to share.",
        },
      ],
    },
    craft: {
      eyebrow: "The craft",
      title: "Patience you can taste",
      body: [
        "From a crackling sourdough crust to the delicate layers of a croissant, the best bakes come from practice, patience and attention to detail.",
        "That is the spirit behind Crumb & Bloom: thoughtful baking, a friendly welcome and treats worth sharing.",
      ],
      image: {
        src: "/images/about/about-sourdough-craft-960.webp",
        srcSet:
          "/images/about/about-sourdough-craft-640.webp 640w, /images/about/about-sourdough-craft-960.webp 960w",
        width: 960,
        height: 1200,
        alt: "A round sourdough loaf with a scored, golden crust resting on linen and a wooden board",
      },
    },
    cta: {
      title: "Find your next favourite bake",
      text: "Browse our breads, pastries, sweet bakes and cakes.",
    },
  },

  menu: {
    metaTitle: "Menu | Crumb & Bloom",
    metaDescription:
      "Browse the Crumb & Bloom menu of breads, pastries, sweet bakes and cakes, then get in touch to enquire about an order.",
    eyebrow: "Fresh from the oven",
    title: "Our menu",
    intro:
      "Breads, pastries, sweet bakes and cakes from the Crumb & Bloom kitchen. Choose your favourites, then get in touch to enquire.",
    note: "Prices and availability are confirmed when you get in touch.",
    placeholder:
      "Placeholder: more menu items and prices will be added once the bakery confirms its full menu.",
    cta: {
      title: "Seen something you like?",
      text: "Get in touch to ask about availability or to place an order.",
    },
  },

  contact: {
    metaTitle: "Contact | Crumb & Bloom",
    metaDescription:
      "Send a message about Crumb & Bloom, a concept bakery website designed and built by sirpelzbuilds as a portfolio project.",
    eyebrow: "Get in touch",
    title: "Contact",
    intro:
      "Have a question about the menu or this project? Send a message using the form, or call or message on WhatsApp.",
    notice: {
      title: "A portfolio project",
      text: "Crumb & Bloom is a concept bakery website, designed and built by sirpelzbuilds as a portfolio project. It is not an operating bakery, so it does not take or deliver orders. Messages sent from this page reach the developer.",
      contactTitle: "Contact the developer",
      personalNote: "This is the developer's personal number, not a bakery phone line.",
    },
    form: {
      title: "Send a message",
      lead: "Your message is sent by email to sirpelzbuilds. Fields not marked optional are required.",
    },
    enquiry: {
      eyebrow: "Enquiries",
      title: "What to include in your message",
      intro: "If you are asking about bakes from the menu, it helps to include:",
      checklist: [
        "The bakes you are interested in and how many",
        "The date you have in mind",
        "Any questions about ingredients or allergens",
        "Your name and the best way to reach you",
      ],
      followUp: "Replies come from sirpelzbuilds by email, or by phone if you leave a number.",
    },
  },
};
