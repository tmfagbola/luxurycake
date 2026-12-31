import { describe, expect, it, vi } from "vitest";
import { postToFormspree } from "./submit";

const url = "https://formspree.io/f/abc";

describe("postToFormspree", () => {
  it("POSTs JSON with the right headers and returns ok", async () => {
    const f = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    const res = await postToFormspree(url, { name: "A", _gotcha: "" }, f);
    expect(res).toEqual({ ok: true });
    const [calledUrl, init] = f.mock.calls[0];
    expect(calledUrl).toBe(url);
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ "Content-Type": "application/json", Accept: "application/json" });
    expect(JSON.parse(init.body)).toEqual({ name: "A", _gotcha: "" });
  });

  it("returns Formspree error messages", async () => {
    const body = JSON.stringify({ errors: [{ message: "email must be valid" }] });
    const f = vi.fn().mockResolvedValue(new Response(body, { status: 422 }));
    expect(await postToFormspree(url, {}, f)).toEqual({ ok: false, message: "email must be valid" });
  });

  it("returns a generic message for non-JSON failures", async () => {
    const f = vi.fn().mockResolvedValue(new Response("oops", { status: 500 }));
    const res = await postToFormspree(url, {}, f);
    expect(res.ok).toBe(false);
  });

  it("handles network errors", async () => {
    const f = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    const res = await postToFormspree(url, {}, f);
    expect(res).toMatchObject({ ok: false });
  });
});
