import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/ht/rapo/2026",
}));

import { Report2026 } from "./Report2026";

describe("Report2026", () => {
  it("places the original nursery gallery after its description and lists all catalog entries", () => {
    render(<Report2026 />);

    const nurseryDescription = screen.getByText(
      "Nou deja gen yon pepinyè pyebwa nan Leyogàn ki sipòte inisyativ rebwazman nou an k ap kontinye. Se yon resous ki deja egziste pou travay nou, se pa yon pwopozisyon pou lavni.",
    );
    const gallery = screen.getByRole("group", {
      name: "Galri foto pepinyè CeloHT",
    });

    expect(nurseryDescription.nextElementSibling).toBe(gallery);
    const galleryImages = Array.from(gallery.querySelectorAll("img"));
    expect(galleryImages).toHaveLength(4);
    expect(
      galleryImages.map((image) =>
        decodeURIComponent(image.getAttribute("src") ?? ""),
      ),
    ).toEqual(
      expect.arrayContaining([
        expect.stringContaining("/nursery-rows.webp"),
        expect.stringContaining("/nursery-seedlings-bags.webp"),
        expect.stringContaining("/nursery-seedling-detail.webp"),
        expect.stringContaining("/nursery-prepared-ground.webp"),
      ]),
    );

    const catalogTitle = screen.getByRole("heading", {
      name: "Katalòg kou — 60 antre nan 12 kategori",
    });
    const catalog = catalogTitle.parentElement;

    if (!catalog) {
      throw new Error("Course catalog container was not rendered.");
    }

    expect(within(catalog).getAllByRole("listitem")).toHaveLength(60);
    expect(within(catalog).getAllByRole("heading", { level: 4 })).toHaveLength(
      12,
    );
    expect(
      within(catalog).getByText("Market Foundations and Structure"),
    ).toBeInTheDocument();
    expect(
      within(catalog).getByText("Advanced Capital Markets and Risk Analysis"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Vizite Akademi CeloHT" }),
    ).toHaveAttribute("href", "https://app.celoht.com/learn/");
    expect(
      screen.getByText(
        "Nan premye faz la, de ajan sipò te patisipe: youn te baze nan Leyogàn, Ayiti, epi lòt la te sipòte aktivite ki gen rapò ak dyaspora a nan Brezil. Nou pa t etabli yon sèvis nan tout peyi a ni yon rezo entènasyonal ki fin etabli.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Ensekirite an Ayiti se te yon kontrent operasyonèl deyò/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/38 participants|Facebook|June 11, 2026/i),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/Tout 60 antre nan katalòg la make in_review/),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/12 avril 2027/)).toHaveLength(2);
  });
});
