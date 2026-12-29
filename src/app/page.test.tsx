import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { DAPP_URL } from "@/lib/constants";

describe("HomePage", () => {
  it("positions the real CeloHT product layer as a finance product preview", () => {
    render(<HomePage />);

    expect(screen.getByText(/The CeloHT product layer/i)).toBeInTheDocument();
    expect(screen.getByText(/CeloHT · Finance/i)).toBeInTheDocument();
    expect(screen.getByText(/0xAC4F2AE7…9c94Bb66/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Celo Sepolia/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Connected wallet/i)).toBeInTheDocument();
    expect(screen.getByText(/Wallet connected/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Receive" })).toBeInTheDocument();
    const governanceLink = screen.getByRole("link", { name: "Governance" });
    expect(governanceLink).toHaveAttribute(
      "href",
      new URL("/governance/", DAPP_URL).toString(),
    );
    expect(governanceLink).toHaveAttribute("target", "_blank");
    expect(governanceLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(governanceLink).toHaveClass("min-w-0");
    expect(governanceLink.querySelector("span")).toHaveClass(
      "[overflow-wrap:anywhere]",
    );

    const phoneNavigation = screen.getByRole("navigation", {
      name: "CeloHT preview navigation",
    });
    for (const label of ["Wallet", "Learn", "Agents", "Reforest"]) {
      const navLink = within(phoneNavigation).getByRole("link", {
        name: label,
      });
      expect(navLink).toHaveClass("min-w-0");
      expect(navLink.querySelector("span")).toHaveClass(
        "[overflow-wrap:anywhere]",
      );
    }
    expect(
      screen.queryByText(/network not connected/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/no wallet connected yet/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/mockup/i)).not.toBeInTheDocument();
  });
});
