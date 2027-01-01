import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/Footer";

describe("Footer", () => {
  it("renders the official social links without the retired footer intro and newsletter block", () => {
    render(<Footer />);

    expect(
      screen.queryByText(/stay connected with celoht/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/CeloHT is a community-driven/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /subscribe/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/email address/i)).not.toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: /website/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/Celo-HaiTi",
    );
    expect(screen.getByRole("link", { name: /instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/celohtofficial/",
    );
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://linkedin.com/company/celoht",
    );
    expect(screen.getByRole("link", { name: /tiktok/i })).toHaveAttribute(
      "href",
      "https://www.tiktok.com/@celohtofficial",
    );
    expect(screen.getByRole("link", { name: /medium/i })).toHaveAttribute(
      "href",
      "https://medium.com/@celoht3/",
    );

    expect(screen.getByText(/organization/i)).toBeInTheDocument();
  });

  it("uses each social brand's SVG mark and color", () => {
    const { container } = render(<Footer />);
    const footer = within(container);

    const brands = [
      { label: "GitHub", icon: "github", color: "#ffffff" },
      {
        label: "Instagram",
        icon: "instagram",
        color:
          "linear-gradient(45deg, #feda75 0%, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5 100%)",
      },
      { label: "LinkedIn", icon: "linkedin", color: "#0a66c2" },
      { label: "Medium", icon: "medium", color: "#ffffff" },
    ];

    for (const brand of brands) {
      const icon = footer
        .getByRole("link", { name: brand.label })
        .querySelector("span") as HTMLSpanElement | null;

      expect(icon?.getAttribute("style")).toContain(
        `/social/${brand.icon}.svg`,
      );
      const expectedStyle = document.createElement("span");
      expectedStyle.style.background = brand.color;
      expect(icon?.style.background).toBe(expectedStyle.style.background);
    }
  });

  it("renders the multicolor TikTok logo asset at the larger dark-background size", () => {
    const { container } = render(<Footer />);
    const tiktokLink = within(container).getByRole("link", { name: "TikTok" });
    const logo = tiktokLink.querySelector("img");

    expect(logo).toHaveAttribute("src", "/social/tiktok.svg");
    expect(logo).toHaveAttribute("alt", "");
    expect(logo).toHaveAttribute("width", "20");
    expect(logo).toHaveAttribute("height", "20");

    const svg = readFileSync(
      resolve(process.cwd(), "public/social/tiktok.svg"),
      "utf8",
    );
    expect(svg).toContain('fill="#FF004F"');
    expect(svg).toContain('fill="#00F2EA"');
    expect(svg).toContain('fill="#ffffff"');
  });
});
