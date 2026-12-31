import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots directives", () => {
  it("allows public resources and points to the normalized sitemap URL", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];

    expect(rules).toContainEqual(
      expect.objectContaining({
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      }),
    );
    expect(result.sitemap).toBe("https://celoht.com/sitemap.xml");
  });
});
