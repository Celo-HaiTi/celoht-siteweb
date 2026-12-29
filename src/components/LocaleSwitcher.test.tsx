import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from "next/navigation";

const mockUsePathname = vi.mocked(usePathname);

describe("LocaleSwitcher", () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue("/fr/a-propos");
  });

  it("shows the current locale code once in the header", () => {
    render(<LocaleSwitcher />);

    expect(screen.getAllByText("FR", { exact: true })).toHaveLength(1);
  });

  it("uses a round Earth photograph instead of a globe icon", () => {
    const { container } = render(<LocaleSwitcher />);
    const earthPhoto = container.querySelector("img");

    expect(earthPhoto?.getAttribute("src")).toContain("earth-blue-marble.jpg");
    expect(earthPhoto?.classList.contains("rounded-full")).toBe(true);
  });
});
