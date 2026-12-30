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
      "Pepinyè nou an nan Leyogàn te deja etabli epi dokimante nan mwa jen 2026. Foto yo montre plant ak zòn ki te prepare pou plante. Li se yon fondasyon ki deja egziste pou pwojè pilòt rebwazman nou an, kote kominote lokal yo ak aktè nan agrikilti patisipe.",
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
        "Premye gwoup Rezo Ajan an te gen 38 patisipan: 23 an Ayiti ak 15 nan dyaspora. Swivi entèn nan fen ane a te idantifye 9 kontribitè aktif: 1 an Ayiti, 1 nan Brezil, 3 nan Chili ak 4 nan Etazini.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Twa poto nou yo, Edikasyon, Rezo Ajan ak Rebwazman, kontinye gide travay nou. Nou fè diferans ant rezilta ki dokimante, travay k ap kontinye ak objektif pou lavni.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Patisipasyon nan premye gwoup la ak kontribisyon aktif nan fen ane a se de mezi ki koresponn ak moman diferan/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Tout 60 antre katalòg yo nan estati in_review/),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/12 avril 2027/)).toHaveLength(2);
  });
});
