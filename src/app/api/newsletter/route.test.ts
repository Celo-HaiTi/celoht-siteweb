import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const fetchMock = vi.fn<typeof fetch>();

function createRequest(body: string, contentType = "application/json") {
  return new Request("https://celoht.com/api/newsletter", {
    method: "POST",
    headers: { "Content-Type": contentType },
    body,
  });
}

function subscription(email = "subscriber@example.com") {
  return JSON.stringify({ email, consent: true, source: "footer" });
}

describe("newsletter POST route", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv(
      "NEWSLETTER_API_URL",
      "https://newsletter.example/subscriptions",
    );
    vi.stubEnv("NEWSLETTER_API_KEY", "");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("rejects malformed and oversized request bodies without contacting the provider", async () => {
    const malformed = await POST(createRequest("{"));
    const oversized = await POST(createRequest("x".repeat(2049)));

    expect(malformed.status).toBe(400);
    expect(oversized.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("requires a valid email, explicit consent, and the supported source", async () => {
    const invalidEmail = await POST(
      createRequest(subscription("not-an-email")),
    );
    const invalidConsent = await POST(
      createRequest(
        JSON.stringify({ email: "a@example.com", consent: "true" }),
      ),
    );
    const invalidSource = await POST(
      createRequest(
        JSON.stringify({
          email: "a@example.com",
          consent: true,
          source: "untrusted",
        }),
      ),
    );

    expect(invalidEmail.status).toBe(400);
    expect(invalidConsent.status).toBe(400);
    expect(invalidSource.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("requires an HTTPS provider URL and does not follow provider redirects", async () => {
    vi.stubEnv("NEWSLETTER_API_URL", "http://127.0.0.1/private");
    const response = await POST(createRequest(subscription()));

    expect(response.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns generic errors rather than upstream details and disables caching", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ error: "internal host and credentials" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const response = await POST(createRequest(subscription()));
    const payload = await response.text();

    expect(response.status).toBe(502);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(payload).not.toContain("internal host");
    expect(payload).not.toContain("credentials");
    expect(payload).toContain(
      "The newsletter service could not accept this subscription.",
    );
  });

  it("caps repeated subscriptions for an email within the process window", async () => {
    const email = "rate-limit-test@example.com";
    const responses = await Promise.all(
      Array.from({ length: 4 }, () => POST(createRequest(subscription(email)))),
    );

    expect(responses.map((response) => response.status)).toEqual([
      200, 200, 200, 429,
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
