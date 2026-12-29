import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NewsPage from "@/app/news/page";
import { translateText } from "@/lib/i18n";

describe("NewsPage", () => {
  it("features the latest Medium updates with links to their original articles", () => {
    render(<NewsPage />);

    const reportLink = screen.getByRole("link", {
      name: "CeloHT 2026 Year-End Report",
    });
    expect(reportLink).toHaveAttribute(
      "href",
      "https://medium.com/@celoht3/celoht-2026-year-end-report-7dd1a3c8a4e3",
    );
    expect(reportLink).toHaveAttribute("target", "_blank");
    expect(reportLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(
      screen.getByRole("link", {
        name: "CeloHT Academy: Building More Accessible Web3 Education in Five Languages",
      }),
    ).toHaveAttribute(
      "href",
      "https://medium.com/@celoht3/celoht-academy-building-more-accessible-web3-education-in-five-languages-1c77012ed706",
    );
  });

  it("translates the new Medium update titles and summaries in every supported locale", () => {
    const text = [
      "CeloHT Academy: Building More Accessible Web3 Education in Five Languages",
      "A year-end report reviewing CeloHT's 2026 activity in education, community support, reforestation, and testnet development, with lessons and priorities for 2027.",
      "An invitation to educators, developers, students, and learners to test the Academy and share feedback on its lessons, translations, assessments, accessibility, and technical functionality.",
    ];

    for (const locale of ["fr", "ht", "es", "pt"] as const) {
      for (const source of text) {
        expect(translateText(source, locale)).not.toBe(source);
      }
    }
  });
});
