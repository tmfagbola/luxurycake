import { describe, expect, it } from "vitest";
import { validateCatalog } from "@/data/catalog";
import { parseEmbedUrl } from "./media";
import type { CatalogItem } from "@/types/catalog";

const img: CatalogItem = {
  id: "a", type: "image", title: "A", description: "d", category: "wedding", startingPrice: 1,
  servings: "x", alt: "alt", aspect: "square", src: "/images/cakes/a.jpg",
};

describe("validateCatalog", () => {
  it("accepts a valid item", () => expect(() => validateCatalog([img])).not.toThrow());
  it("names duplicate ids", () => expect(() => validateCatalog([img, img])).toThrow(/Duplicate id "a"/));
  it("rejects unknown categories", () =>
    expect(() => validateCatalog([{ ...img, category: "nope" as never }])).toThrow(/"a".*unknown category/));
  it("rejects videos without a source", () =>
    expect(() => validateCatalog([{ ...img, type: "video", poster: "/p.jpg" } as unknown as CatalogItem])).toThrow(/videoSrc or embedUrl/));
});

describe("parseEmbedUrl", () => {
  it("converts YouTube and Vimeo", () => {
    expect(parseEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(parseEmbedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(parseEmbedUrl("https://vimeo.com/123456")).toBe("https://player.vimeo.com/video/123456");
  });
  it("blocks other hosts and http", () => {
    expect(parseEmbedUrl("https://evil.example/embed/x")).toBeNull();
    expect(parseEmbedUrl("http://youtu.be/dQw4w9WgXcQ")).toBeNull();
    expect(parseEmbedUrl("javascript:alert(1)")).toBeNull();
  });
});
