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
 * 3. Add or edit an entry below. Replace the placeholder entries.
 */
export const catalog: CatalogItem[] = [
  {
    id: "blush-rose-tiers",
    type: "image",
    title: "Blush Rose Tiers",
    description: "Three tiers of hand-piped buttercream roses in soft blush and ivory.",
    category: "wedding",
    startingPrice: 420,
    servings: "Serves 60-80",
    alt: "Placeholder: three-tier blush wedding cake with piped roses",
    aspect: "portrait",
    suggestedSize: "3-tier",
    src: "/images/cakes/wedding-1.jpg",
  },
  {
    id: "gilded-ivory-wedding",
    type: "image",
    title: "Gilded Ivory",
    description: "Smooth ivory fondant with edible gold leaf and sugar peonies.",
    category: "wedding",
    startingPrice: 360,
    servings: "Serves 30-40",
    alt: "Placeholder: two-tier ivory fondant cake with gold leaf",
    aspect: "square",
    suggestedSize: "2-tier",
    src: "/images/cakes/wedding-2.jpg",
  },
  {
    id: "royal-process-film",
    type: "video",
    title: "Piping a Royal Rose",
    description: "Watch a buttercream rose take shape, petal by petal.",
    category: "wedding",
    startingPrice: 95,
    servings: "Serves 8-10",
    alt: "Placeholder: close-up of a hand piping a buttercream rose",
    aspect: "portrait",
    suggestedSize: "6-round",
    poster: "/images/cakes/video-1-poster.jpg",
    videoSrc: "/videos/piping-rose.mp4",
  },
  {
    id: "golden-birthday",
    type: "image",
    title: "Golden Birthday",
    description: "A drip cake with caramel, macarons and fresh berries.",
    category: "celebration",
    startingPrice: 85,
    servings: "Serves 14-18",
    alt: "Placeholder: birthday drip cake topped with macarons",
    aspect: "landscape",
    suggestedSize: "8-round",
    src: "/images/cakes/celebration-1.jpg",
  },
  {
    id: "sweet-sixteen",
    type: "image",
    title: "Sweet Celebration",
    description: "Pastel buttercream with a hand-lettered message and sugar blooms.",
    category: "celebration",
    startingPrice: 75,
    servings: "Serves 8-10",
    alt: "Placeholder: pastel buttercream birthday cake with lettering",
    aspect: "portrait",
    suggestedSize: "6-round",
    src: "/images/cakes/celebration-2.jpg",
  },
  {
    id: "petite-cupcakes",
    type: "image",
    title: "Petite Cupcake Box",
    description: "Twelve cupcakes in assorted flavors, each finished with a buttercream swirl.",
    category: "cupcakes",
    startingPrice: 36,
    servings: "Set of 12",
    alt: "Placeholder: box of twelve decorated cupcakes",
    aspect: "square",
    src: "/images/cakes/cupcakes-1.jpg",
  },
  {
    id: "salted-caramel-treats",
    type: "image",
    title: "Salted Caramel Treats",
    description: "Brownies, shortbread and sugar cookies for dessert tables and gifts.",
    category: "cupcakes",
    startingPrice: 28,
    servings: "Box of 9",
    alt: "Placeholder: box of brownies and cookies",
    aspect: "landscape",
    src: "/images/cakes/cupcakes-2.jpg",
  },
  {
    id: "sugar-flower-keepsake",
    type: "image",
    title: "Sugar Flower Keepsake",
    description: "A handmade sugar flower bouquet that lasts long after the party.",
    category: "crafts",
    startingPrice: 55,
    servings: "Keepsake piece",
    alt: "Placeholder: handmade sugar flower bouquet",
    aspect: "portrait",
    src: "/images/cakes/crafts-1.jpg",
  },
  {
    id: "custom-cake-topper",
    type: "image",
    title: "Custom Cake Topper",
    description: "Hand-cut and painted toppers made to match your theme.",
    category: "crafts",
    startingPrice: 18,
    servings: "Single topper",
    alt: "Placeholder: hand-painted cake topper",
    aspect: "square",
    src: "/images/cakes/crafts-2.jpg",
  },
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
    if (!(item.startingPrice >= 0)) {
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
