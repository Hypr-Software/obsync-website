import { afterEach, describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { site } from "@/lib/site";

import { Hero } from "./hero";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Hero", () => {
  test("should render the heading from the site name without waiting for the stream", async () => {
    vi.stubGlobal(
      "requestIdleCallback",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelIdleCallback", vi.fn());

    const { container } = await render(<Hero />);

    const heading = container.querySelector("h1");
    if (!heading) throw new Error("Hero did not render an h1 heading");
    expect(heading.textContent).toContain(site.name);
    expect(heading.querySelectorAll("[data-signal-glyph]")).toHaveLength(site.name.length);
  });

  test("should show the CSS poster and defer the WebGL stream until the browser is idle", async () => {
    vi.stubGlobal(
      "requestIdleCallback",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelIdleCallback", vi.fn());

    const { container } = await render(<Hero />);

    expect(container.querySelector(".hero-stream-poster")).not.toBeNull();
    await new Promise(resolve => window.setTimeout(resolve, 50));
    expect(container.querySelector('[class*="min-h-[240px]"]')).toBeNull();
    expect(container.querySelector("canvas")).toBeNull();
  });
});
