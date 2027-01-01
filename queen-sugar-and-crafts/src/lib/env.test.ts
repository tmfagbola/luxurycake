import { describe, expect, it } from "vitest";
import { parseFormspreeEndpoint, parseWhatsAppNumber } from "./env";

describe("parseWhatsAppNumber", () => {
  it("strips formatting", () => expect(parseWhatsAppNumber("+44 7123-456789")).toBe("447123456789"));
  it("rejects missing, short and non-numeric", () => {
    expect(parseWhatsAppNumber(undefined)).toBeNull();
    expect(parseWhatsAppNumber("1234")).toBeNull();
    expect(parseWhatsAppNumber("abc12345678")).toBeNull();
  });
});

describe("parseFormspreeEndpoint", () => {
  it("accepts formspree.io https URLs", () =>
    expect(parseFormspreeEndpoint("https://formspree.io/f/abc123")).toBe("https://formspree.io/f/abc123"));
  it("rejects other hosts, http and empty", () => {
    expect(parseFormspreeEndpoint("https://evil.example/f/abc")).toBeNull();
    expect(parseFormspreeEndpoint("http://formspree.io/f/abc")).toBeNull();
    expect(parseFormspreeEndpoint("")).toBeNull();
    expect(parseFormspreeEndpoint("https://formspree.io/")).toBeNull();
  });
});

describe("placeholder endpoint", () => {
  it("rejects the example value from .env.example", () =>
    expect(parseFormspreeEndpoint("https://formspree.io/f/your_form_id")).toBeNull());
});
