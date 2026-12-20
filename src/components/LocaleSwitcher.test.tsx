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
});
