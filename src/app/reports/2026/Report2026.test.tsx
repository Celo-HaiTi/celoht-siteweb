import { render, screen, within } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/ht/rapo/2026"),
}));

import { Report2026 } from "./Report2026";

describe("Report2026", () => {
  it("places the original nursery gallery after its description and lists all catalog entries", () => {
    vi.mocked(usePathname).mockReturnValue("/ht/rapo/2026");
    const { container } = render(<Report2026 />);

    expect(container.textContent).not.toContain("\u2014");

    const nurseryDescription = screen.getByText(
      "Nan dat 11 jen 2026, pepinyè Leyogàn nan te deja etabli, epi nou te dokimante plant yo ak zòn ki te prepare pou plante. Kat foto sa yo montre resous ki deja egziste a, ki bay pwojè pilòt rebwazman nou an yon pwen depa konkrè, avèk patisipasyon kominote lokal yo ak aktè agrikòl yo.",
    );
    const gallery = screen.getByRole("group", {
      name: "Galri foto pepinyè CeloHT",
    });

    expect(nurseryDescription.nextElementSibling).toBe(gallery);
    expect(gallery.className).not.toMatch(/\b(?:rounded-|border|bg-)/);
    for (const figure of gallery.querySelectorAll("figure")) {
      expect(figure.className).not.toMatch(/\b(?:rounded-|border)/);
    }
    for (const label of gallery.querySelectorAll("figcaption span")) {
      expect(label.className).not.toMatch(/\b(?:rounded-|border|bg-)/);
    }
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
      name: "Katalòg kou: 60 kou nan 12 kategori",
    });
    const catalog = catalogTitle.parentElement;
    const educationSection = screen
      .getByRole("heading", { level: 2, name: "Edikasyon" })
      .closest("article");

    if (!catalog) {
      throw new Error("Course catalog container was not rendered.");
    }

    if (!educationSection) {
      throw new Error("Education section was not rendered.");
    }

    const academyImage = educationSection.querySelector("img");
    expect(academyImage).toBeInTheDocument();
    expect(
      decodeURIComponent(academyImage?.getAttribute("src") ?? ""),
    ).toContain("/celoht-academy.jpg");
    expect(catalog.className).not.toMatch(/\b(?:rounded-|border|bg-)/);
    for (const category of within(catalog).getAllByRole("heading", {
      level: 4,
    })) {
      const categorySection = category.closest("section");
      expect(categorySection?.className).not.toMatch(
        /\b(?:rounded-|border|bg-)/,
      );
    }
    expect(within(catalog).getAllByRole("listitem")).toHaveLength(60);
    expect(within(catalog).getAllByRole("heading", { level: 4 })).toHaveLength(
      12,
    );
    expect(
      within(catalog).getByText("Fondman ak estrikti mache finansye yo"),
    ).toBeInTheDocument();
    expect(
      within(catalog).getByText("Mache kapital ak analiz risk nan nivo avanse"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Vizite Akademi CeloHT" }),
    ).toHaveAttribute("href", "https://app.celoht.com/learn/");
    expect(
      screen.getByText(/CELO se byen natif rezo Celo a/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Politik ofisyèl san token" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/Celo-HaiTi/celoht-siteweb/blob/main/docs/no-token-policy.md",
    );
    expect(
      screen.getByText(
        "Premye gwoup Rezo Ajan an te gen 38 patisipan: 23 an Ayiti ak 15 nan dyaspora. Swivi entèn nan fen ane a te idantifye 9 kontribitè aktif: 1 an Ayiti, 1 nan Brezil, 3 nan Chili ak 4 nan Etazini.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Premye gwoup la ak kantite kontribitè aktif nan fen ane a reprezante de etap diferan/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/katalòg la make kou yo in_review ak not_reviewed/),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/12 avril 2027/)).toHaveLength(3);
    const evidenceRegister = screen
      .getByRole("heading", {
        level: 2,
        name: "Rejis Prèv ak Verifikasyon",
      })
      .closest("article");
    if (!evidenceRegister) {
      throw new Error("Evidence register was not rendered.");
    }

    const evidenceCategories = evidenceRegister.querySelectorAll("p.font-mono");
    expect(evidenceCategories).toHaveLength(18);
    for (const category of evidenceCategories) {
      expect(category.textContent).not.toMatch(/^\d{2}\./);
    }
    const platformAuditLinks = screen.getAllByRole("link", {
      name: "Odit platfòm 19 desanm",
    });
    expect(platformAuditLinks).toHaveLength(2);
    for (const link of platformAuditLinks) {
      expect(link).toHaveAttribute(
        "href",
        "https://github.com/Celo-HaiTi/celoht-dapp/blob/main/PLATFORM_AUDIT_2026-12-19.md",
      );
    }
  });

  it("renders localized report headings in all five supported languages", () => {
    const localizedHeadings = [
      [
        "/reports/2026",
        "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
      ],
      [
        "/fr/reports/2026",
        "Rapport de fin d’année 2026 de CeloHT : renforcer l’accès numérique, l’éducation et la résilience environnementale depuis Haïti",
      ],
      [
        "/ht/rapo/2026",
        "Rapò CeloHT pou Fen Ane 2026: Devlopman Aksè Dijital, Edikasyon ak Rezilyans Anviwònmantal ann Ayiti",
      ],
      [
        "/es/reports/2026",
        "Informe de cierre de 2026 de CeloHT: construcción de acceso digital, educación y resiliencia ambiental desde Haití",
      ],
      [
        "/pt/reports/2026",
        "Relatório de fim de ano 2026 da CeloHT: construindo acesso digital, educação e resiliência ambiental a partir do Haiti",
      ],
    ];

    for (const [pathname, heading] of localizedHeadings) {
      vi.mocked(usePathname).mockReturnValue(pathname);
      const { container, unmount } = render(<Report2026 />);
      expect(container.textContent).not.toContain("\u2014");
      expect(
        within(container).getByRole("heading", { level: 1, name: heading }),
      ).toBeInTheDocument();
      unmount();
    }
  });

  it("renders the 60 course titles in the selected report language", () => {
    const localizedCourseTitles = [
      [
        "/reports/2026",
        "Market Foundations and Structure",
        "Advanced Capital Markets and Risk Analysis",
      ],
      [
        "/fr/reports/2026",
        "Fondamentaux et structure des marchés",
        "Marchés des capitaux et analyse des risques : niveau avancé",
      ],
      [
        "/ht/rapo/2026",
        "Fondman ak estrikti mache finansye yo",
        "Mache kapital ak analiz risk nan nivo avanse",
      ],
      [
        "/es/reports/2026",
        "Fundamentos y estructura de los mercados",
        "Mercados de capitales y análisis de riesgos avanzados",
      ],
      [
        "/pt/reports/2026",
        "Fundamentos e estrutura dos mercados",
        "Mercados de capitais e análise avançada de riscos",
      ],
    ];

    for (const [pathname, firstTitle, lastTitle] of localizedCourseTitles) {
      vi.mocked(usePathname).mockReturnValue(pathname);
      const { container, unmount } = render(<Report2026 />);
      const catalog = within(container).getByRole("heading", {
        level: 3,
        name: /60 .*12/,
      }).parentElement;

      if (!catalog) {
        throw new Error("Course catalog container was not rendered.");
      }

      expect(catalog.querySelectorAll("ol li")).toHaveLength(60);
      expect(within(catalog).getByText(firstTitle)).toBeInTheDocument();
      expect(within(catalog).getByText(lastTitle)).toBeInTheDocument();
      unmount();
    }
  });
});
