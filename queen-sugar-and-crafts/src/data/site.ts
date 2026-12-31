export const siteConfig = {
  name: "Queen Sugar and Crafts",
  tagline: "Handcrafted cakes and keepsakes, made with butter, patience and a little gold.",
  description:
    "Bespoke wedding cakes, celebration cakes, cupcakes and handmade crafts by Queen Sugar and Crafts.",
  currency: "GBP",
  locale: "en-GB",
  /** Earliest event date customers can choose, in days from today. */
  leadTimeDays: 7,
  hero: {
    poster: "/images/hero-poster.jpg",
    videoSrc: "/videos/hero.mp4" as string | undefined,
    embedUrl: undefined as string | undefined,
    posterAlt: "A hand-decorated blush wedding cake on a marble stand",
  },
  craft: {
    eyebrow: "Behind the scenes",
    heading: "Made by hand, from the first crumb to the last petal",
    story:
      "Queen Sugar and Crafts began at a kitchen table with one belief: a celebration cake should taste as beautiful as it looks. Every design is sketched, baked, layered and finished by hand in small batches.",
    pillars: [
      {
        icon: "wheat",
        title: "Honest ingredients",
        text: "Free-range eggs, real butter, Madagascan vanilla and Belgian chocolate. No shortcuts.",
      },
      {
        icon: "hand",
        title: "Hand-finished detail",
        text: "Every petal, pearl and flourish is piped or sculpted by hand, never stamped.",
      },
      {
        icon: "sparkles",
        title: "Made for you",
        text: "We match your colors, theme and dietary needs, and talk it through before we bake.",
      },
    ] as const,
    quote: "Every cake is a small piece of art you can eat.",
    video: {
      poster: "/images/cakes/process-poster.jpg",
      videoSrc: "/videos/process.mp4" as string | undefined,
      embedUrl: undefined as string | undefined,
      caption: "Watch a cake come together in our studio.",
      alt: "Hands decorating a cake in the studio",
    },
  },
  band: {
    image: "/images/cakes/celebration-1.jpg",
    alt: "A celebration cake finished with fresh berries",
    script: "made with love",
    quote: "Every cake is a small piece of art you can eat.",
  },
  contact: {
    instagramUrl: "https://www.instagram.com/queensugarandcrafts",
    instagramHandle: "@queensugarandcrafts",
  },
  hours: [
    { days: "Monday to Friday", hours: "9:00 to 17:00" },
    { days: "Saturday", hours: "10:00 to 15:00" },
    { days: "Sunday", hours: "By appointment" },
  ],
  pickup: {
    address: "12 Example Street, Your Town, AB1 2CD",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=12+Example+Street+Your+Town",
    notes: "Pickup by appointment. We will confirm a time slot when we reply to your inquiry.",
  },
} as const;
