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
    poster: "/images/cakes/gold-leaf-celebration.jpeg",
    /** Vertical focus of the poster photo when it is cropped to fill the hero. */
    posterPosition: "50% 22%",
    /** Add your compressed MP4 to /public/videos/ and set this to "/videos/hero.mp4". */
    videoSrc: undefined as string | undefined,
    embedUrl: undefined as string | undefined,
    posterAlt: "A white celebration cake decorated with gold leaf and gold and white spheres",
    /** Photo slideshow used when there is no hero video. The first slide is the poster above. */
    slides: [
      {
        image: "/images/cakes/gold-leaf-celebration.jpeg",
        position: "50% 22%",
        eyebrow: "Celebration cakes",
        alt: "A white celebration cake decorated with gold leaf and gold and white spheres",
      },
      {
        image: "/images/cakes/gold-fan-marble.jpeg",
        position: "50% 30%",
        eyebrow: "Wedding & anniversary cakes",
        alt: "A tall cake with marbled blush fondant, gold edging and a gold fan topper",
      },
      {
        image: "/images/cakes/together-forever.jpeg",
        position: "50% 40%",
        eyebrow: "Bespoke & handmade",
        alt: "A smooth fondant cake with a ruffled base and a lettered board",
      },
    ],
  },
  menu: {
    script: "flavors & sizes",
    heading: "The Cake Menu",
    intro: "Mix and match. Tell us what you love and we will build the cake around it.",
    image: "/images/cakes/midnight-gold.jpeg",
    alt: "A navy and black cake with gold splatter",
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
      poster: "/images/cakes/cake-video-poster.jpg",
      videoSrc: "/videos/cake-showcase.mp4" as string | undefined,
      embedUrl: undefined as string | undefined,
      caption: "A tray cake with ruffled white fondant, purple flowers and gold pearls.",
      stillCaption: "Every line, edge and flourish is finished by hand.",
      alt: "A long tray cake with ruffled white fondant, purple flowers, gold pearls and gold candles",
    },
  },
  band: {
    image: "/images/cakes/roses-gold-fans.jpeg",
    alt: "A tall white cake with sugar roses, gold spheres and gold fans",
    script: "made with love",
    quote: "Every cake is a small piece of art you can eat.",
  },
  contact: {
    /** Threads uses the same username as the linked Instagram account. */
    instagramUrl: "https://www.instagram.com/queenssugarcraft",
    instagramHandle: "@queenssugarcraft",
    threadsUrl: "https://www.threads.net/@queenssugarcraft",
    threadsHandle: "@queenssugarcraft",
    tiktokUrl: "https://www.tiktok.com/@esthershem1",
    tiktokHandle: "@esthershem1",
  },
  /** Used by the footer and the Privacy Notice page. Replace the placeholders before launch. */
  legal: {
    /** Name of the person or company that runs the business (the "data controller"). */
    controllerName: "Queen Sugar and Crafts",
    contactEmail: "estherpmybest@gmail.com",
    postalAddress: "1 Artisan Way, Exeter, EX2 7UG",
    /**
     * How long inquiry emails are kept before you delete them, once the inquiry is dealt with.
     * Records you must keep by law (such as invoices and payments) are covered separately in the notice.
     */
    retention: "one month",
    lastUpdated: "1 January 2027",
  },
  hours: [
    { days: "Monday to Friday", hours: "9:00 to 17:00" },
    { days: "Saturday", hours: "10:00 to 15:00" },
    { days: "Sunday", hours: "By appointment" },
  ],
  pickup: {
    address: "1 Artisan Way, Exeter, EX2 7UG",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1+Artisan+Way+Exeter+EX2+7UG",
    notes: "Pickup by appointment. We will confirm a time slot when we reply to your inquiry.",
  },
} as const;
