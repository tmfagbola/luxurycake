import type { SizeId } from "@/data/order-options";

export const CATEGORY_IDS = ["wedding", "celebration", "cupcakes", "crafts"] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  label: string;
}

export type CardAspect = "portrait" | "square" | "landscape";

interface CatalogItemBase {
  /** Unique, kebab-case. */
  id: string;
  title: string;
  /** One or two sentences. */
  description: string;
  category: CategoryId;
  /** Starting price in GBP. Leave out to show "Price on request". */
  startingPrice?: number;
  /** For example "Serves 30-40" or "Set of 12". Optional. */
  servings?: string;
  /** Accessible description of the photo or video. */
  alt: string;
  /** Reserves space in the masonry grid to avoid layout shift. */
  aspect: CardAspect;
  /** Prefills Step 2 of the order form. */
  suggestedSize?: SizeId;
}

export interface ImageItem extends CatalogItemBase {
  type: "image";
  /** Path under /public, for example "/images/cakes/blush-rose.jpg". */
  src: string;
}

export type VideoSource =
  | { videoSrc: string; embedUrl?: string }
  | { videoSrc?: string; embedUrl: string };

export type VideoItem = CatalogItemBase & {
  type: "video";
  /** Poster image path under /public. Required. */
  poster: string;
} & VideoSource;

export type CatalogItem = ImageItem | VideoItem;
