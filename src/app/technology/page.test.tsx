import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TechnologyPage from "@/app/technology/page";

describe("TechnologyPage", () => {
  it("shows the Celo logo for CELO and omits the infrastructure card numbers", () => {
    render(<TechnologyPage />);

    for (const title of ["Celo", "USDm", "CELO", "Valora"]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }

    expect(screen.queryByText(/^0[1-4]$/)).not.toBeInTheDocument();

    const celoCard = screen
      .getByRole("heading", { name: "CELO" })
      .closest("article");
    const logoSource = celoCard?.querySelector("img")?.getAttribute("src");

    expect(logoSource).toBeTruthy();
    expect(decodeURIComponent(logoSource ?? "")).toContain("/celo-logo.png");
  });
});
