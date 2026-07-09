import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "./NotFound";

describe("NotFound page", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the 404 heading and a link home", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/does-not-exist"]}>
        <NotFound />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByText(/page not found/i)).toBeInTheDocument();

    const home = screen.getByRole("link", { name: /return to home/i });
    expect(home).toHaveAttribute("href", "/");
  });

  it("logs the attempted route for observability", () => {
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/ghost-route"]}>
        <NotFound />
      </MemoryRouter>
    );
    expect(errorSpy).toHaveBeenCalledWith(
      expect.stringContaining("404 Error"),
      "/ghost-route"
    );
  });
});
