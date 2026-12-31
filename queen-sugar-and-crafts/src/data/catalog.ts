import type { CatalogItem, Category } from "@/types/catalog";
import { CATEGORY_IDS } from "@/types/catalog";

/**
 * Exhibition filter tabs. "All" is added by the UI.
 */
export const categories: Category[] = [
  { id: "wedding", label: "Wedding Cakes" },
  { id: "celebration", label: "Birthday & Celebration" },
  { id: "cupcakes", label: "Cupcakes & Treats" },
  { id: "crafts", label: "Handmade Crafts" },
];

/**
 * HOW TO ADD YOUR OWN WORK
 * 1. Copy your photo into /public/images/cakes/ (JPEG, up to about 2000px on the long edge).
 * 2. Copy your video into /public/videos/ (MP4, under 10 MB) and add a poster photo,
 *    or set `embedUrl` to a YouTube, Vimeo or Cloudinary link instead.
 * 3. Add or edit an entry below.
 */
export const catalog: CatalogItem[] = [
  {
    id: "wedding-three-tier-blue",
    type: "image",
    title: "Three-Tier White & Royal Blue",
    description: "Three white tiers with gold leaf details and royal blue roses.",
    category: "wedding",
    alt: "Photo: three white tiers with gold leaf details and royal blue roses.",
    aspect: "portrait",
    suggestedSize: "3-tier",
    src: "/images/cakes/wedding-three-tier-blue.jpeg",
  },
  {
    id: "anniversary-two-tier-blue",
    type: "image",
    title: "27th Anniversary Tiers",
    description: "Two tiers with blue ruffled fondant, gold pearls and sugar flowers.",
    category: "wedding",
    alt: "Photo: two tiers with blue ruffled fondant, gold pearls and sugar flowers.",
    aspect: "portrait",
    suggestedSize: "2-tier",
    src: "/images/cakes/anniversary-two-tier-blue.jpeg",
  },
  {
    id: "gold-fan-marble",
    type: "image",
    title: "Gold Fan & Marble",
    description: "A tall cake with marbled blush fondant, gold edging and a gold fan topper.",
    category: "wedding",
    alt: "Photo: a tall cake with marbled blush fondant, gold edging and a gold fan topper.",
    aspect: "square",
    suggestedSize: "2-tier",
    src: "/images/cakes/gold-fan-marble.jpeg",
  },
  {
    id: "white-gold-bear-birthday",
    type: "image",
    title: "White & Gold Birthday Bear",
    description: "White buttercream with gold brush strokes and a bear topper.",
    category: "celebration",
    alt: "Photo: white buttercream with gold brush strokes and a bear topper.",
    aspect: "landscape",
    src: "/images/cakes/white-gold-bear-birthday.jpeg",
  },
  {
    id: "roses-gold-fans",
    type: "image",
    title: "Roses & Gold Fans",
    description: "A tall white cake with sugar roses, gold spheres and gold fan details.",
    category: "celebration",
    alt: "Photo: a tall white cake with sugar roses, gold spheres and gold fan details.",
    aspect: "portrait",
    src: "/images/cakes/roses-gold-fans.jpeg",
  },
  {
    id: "butterfly-birthday-tiers",
    type: "image",
    title: "Butterfly Birthday",
    description: "Pink ruffles, gold edging, fresh flowers and gold butterflies.",
    category: "celebration",
    alt: "Photo: pink ruffles, gold edging, fresh flowers and gold butterflies.",
    aspect: "portrait",
    src: "/images/cakes/butterfly-birthday-tiers.jpeg",
  },
  {
    id: "gold-piped-birthday",
    type: "image",
    title: "Gold Piped Birthday",
    description: "Smooth white fondant with gold piping and gold spheres.",
    category: "celebration",
    alt: "Photo: smooth white fondant with gold piping and gold spheres.",
    aspect: "portrait",
    src: "/images/cakes/gold-piped-birthday.jpeg",
  },
  {
    id: "gold-leaf-celebration",
    type: "image",
    title: "Gold Leaf Celebration",
    description: "A white cake with gold leaf, gold and white spheres and a hand-lettered message.",
    category: "celebration",
    alt: "Photo: a white cake with gold leaf, gold and white spheres and a hand-lettered message.",
    aspect: "portrait",
    src: "/images/cakes/gold-leaf-celebration.jpeg",
  },
  {
    id: "midnight-gold",
    type: "image",
    title: "Midnight & Gold",
    description: "Navy and black fondant with gold splatter on a white base.",
    category: "celebration",
    alt: "Photo: navy and black fondant with gold splatter on a white base.",
    aspect: "portrait",
    src: "/images/cakes/midnight-gold.jpeg",
  },
  {
    id: "superhero-birthday",
    type: "image",
    title: "Superhero Birthday",
    description: "A custom printed superhero cake with a personalised name.",
    category: "celebration",
    alt: "Photo: a custom printed superhero cake with a personalised name.",
    aspect: "square",
    src: "/images/cakes/superhero-birthday.jpeg",
  },
  {
    id: "ribbon-pearl",
    type: "image",
    title: "Ribbon & Pearl",
    description: "Piped white cream rosettes with red ribbon bows and sugar pearls.",
    category: "celebration",
    alt: "Photo: piped white cream rosettes with red ribbon bows and sugar pearls.",
    aspect: "square",
    src: "/images/cakes/ribbon-pearl.jpeg",
  },
  {
    id: "together-forever",
    type: "image",
    title: "Together Forever",
    description: "Smooth fondant with a ruffled base and a lettered cake board.",
    category: "celebration",
    alt: "Photo: smooth fondant with a ruffled base and a lettered cake board.",
    aspect: "square",
    src: "/images/cakes/together-forever.jpeg",
  },
  {
    id: "gold-dust-birthday",
    type: "image",
    title: "Gold Dust Birthday",
    description: "A black, gold-dusted top over a white base with a hand-lettered plaque.",
    category: "celebration",
    alt: "Photo: a black, gold-dusted top over a white base with a hand-lettered plaque.",
    aspect: "portrait",
    src: "/images/cakes/gold-dust-birthday.jpeg",
  },
  {
    id: "miss-to-mrs",
    type: "image",
    title: "Miss to Mrs",
    description: "A bridal celebration cake with a printed illustration and gold detail.",
    category: "celebration",
    alt: "Photo: a bridal celebration cake with a printed illustration and gold detail.",
    aspect: "portrait",
    src: "/images/cakes/miss-to-mrs.jpeg",
  },
  {
    id: "cupcake-box",
    type: "image",
    title: "Cupcake Gift Box",
    description: "Six cupcakes in a gift box with red roses and heart toppers.",
    category: "cupcakes",
    alt: "Photo: six cupcakes in a gift box with red roses and heart toppers.",
    aspect: "landscape",
    src: "/images/cakes/cupcake-box.jpeg",
  },
  {
    id: "chocolate-cupcakes",
    type: "image",
    title: "Chocolate Cupcakes",
    description: "Chocolate cupcakes with swirled buttercream and chocolate shavings.",
    category: "cupcakes",
    alt: "Photo: chocolate cupcakes with swirled buttercream and chocolate shavings.",
    aspect: "portrait",
    src: "/images/cakes/chocolate-cupcakes.jpeg",
  },
  {
    id: "loaf-cakes",
    type: "image",
    title: "Loaf Cakes",
    description: "A tray of freshly baked loaf cakes.",
    category: "cupcakes",
    alt: "Photo: a tray of freshly baked loaf cakes.",
    aspect: "portrait",
    src: "/images/cakes/loaf-cakes.jpeg",
  },
  {
    id: "pastry-box",
    type: "image",
    title: "Pastry Box",
    description: "A box of golden baked pastries.",
    category: "cupcakes",
    alt: "Photo: a box of golden baked pastries.",
    aspect: "landscape",
    src: "/images/cakes/pastry-box.jpeg",
  },
  {
    id: "party-platter",
    type: "image",
    title: "Party Platter",
    description: "A large platter of small chops for celebrations.",
    category: "cupcakes",
    alt: "Photo: a large platter of small chops for celebrations.",
    aspect: "square",
    src: "/images/cakes/party-platter.jpeg",
  },
  {
    id: "cooking-pot-cake",
    type: "image",
    title: "Cooking Pot Cake",
    description: "A sculpted cake in the shape of a cooking pot, with fondant vegetables.",
    category: "crafts",
    alt: "Photo: a sculpted cake in the shape of a cooking pot, with fondant vegetables.",
    aspect: "square",
    src: "/images/cakes/cooking-pot-cake.jpeg",
  },
  {
    id: "gold-gourd-log",
    type: "image",
    title: "Gold Gourd & Wood",
    description: "A sculpted cake with a gold gourd on a wood-textured base and beaded details.",
    category: "crafts",
    alt: "Photo: a sculpted cake with a gold gourd on a wood-textured base and beaded details.",
    aspect: "portrait",
    src: "/images/cakes/gold-gourd-log.jpeg",
  },
  {
    id: "polo-shirt-cake",
    type: "image",
    title: "Polo Shirt Cake",
    description: "A sculpted navy polo shirt with buttons and a stitched logo.",
    category: "crafts",
    alt: "Photo: a sculpted navy polo shirt with buttons and a stitched logo.",
    aspect: "square",
    src: "/images/cakes/polo-shirt-cake.jpeg",
  },
  {
    id: "tuxedo-cake",
    type: "image",
    title: "Tuxedo Cake",
    description: "A sculpted tuxedo with a gold bow tie, buttons and gold leaves.",
    category: "crafts",
    alt: "Photo: a sculpted tuxedo with a gold bow tie, buttons and gold leaves.",
    aspect: "square",
    src: "/images/cakes/tuxedo-cake.jpeg",
  },
  {
    id: "shirt-bow-tie-cake",
    type: "image",
    title: "Shirt & Bow Tie Cake",
    description: "A sculpted shirt and bow tie with a lettered plaque.",
    category: "crafts",
    alt: "Photo: a sculpted shirt and bow tie with a lettered plaque.",
    aspect: "portrait",
    src: "/images/cakes/shirt-bow-tie-cake.jpeg",
  },
  // Prices and servings are optional. Add them to any item when you are ready:
  //   startingPrice: 85,
  //   servings: "Serves 14-18",
  // Video example (needs a poster photo and an MP4 under 10 MB, or an embedUrl):
  // {
  //   id: "piping-a-rose", type: "video", title: "Piping a Rose", description: "...",
  //   category: "wedding", alt: "...", aspect: "portrait",
  //   poster: "/images/cakes/piping-a-rose-poster.jpg", videoSrc: "/videos/piping-a-rose.mp4",
  // },
];

/** Throws with the offending item id when the catalog is malformed. */
export function validateCatalog(items: CatalogItem[]): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) throw new Error(`[catalog] Duplicate id "${item.id}"`);
    seen.add(item.id);
    if (!CATEGORY_IDS.includes(item.category)) {
      throw new Error(`[catalog] "${item.id}" has unknown category "${item.category}"`);
    }
    if (!item.title.trim() || !item.alt.trim()) {
      throw new Error(`[catalog] "${item.id}" needs a title and alt text`);
    }
    if (item.startingPrice !== undefined && !(item.startingPrice >= 0)) {
      throw new Error(`[catalog] "${item.id}" has an invalid startingPrice`);
    }
    if (item.type === "image" && !item.src) {
      throw new Error(`[catalog] "${item.id}" is an image without src`);
    }
    if (item.type === "video") {
      if (!item.poster) throw new Error(`[catalog] "${item.id}" is a video without poster`);
      if (!item.videoSrc && !item.embedUrl) {
        throw new Error(`[catalog] "${item.id}" needs videoSrc or embedUrl`);
      }
    }
  }
}

validateCatalog(catalog);

export function getItem(id: string | undefined): CatalogItem | undefined {
  return id ? catalog.find((i) => i.id === id) : undefined;
}
