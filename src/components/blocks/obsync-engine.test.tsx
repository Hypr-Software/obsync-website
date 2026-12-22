import { afterEach, describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { Features14 } from "./obsync-engine";

let spacer: HTMLDivElement | null = null;

const webgl2Available = () => {
  const probe = document.createElement("canvas");
  const context = probe.getContext("webgl2");
  if (!context) return false;
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
};

const mountOffscreen = async () => {
  spacer = document.createElement("div");
  spacer.style.height = `${window.innerHeight + 1500}px`;
  document.body.append(spacer);

  const { container } = await render(<Features14 />);
  const section = container.querySelector<HTMLElement>("#features");
  if (!section) throw new Error("Features14 did not render the features section");
  return section;
};

afterEach(() => {
  spacer?.remove();
  spacer = null;
  window.scrollTo(0, 0);
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Features14", () => {
  test("should defer creating the WebGL canvas until the section enters the viewport", async () => {
    const section = await mountOffscreen();

    expect(section.getBoundingClientRect().top).toBeGreaterThan(window.innerHeight);

    await new Promise(resolve => window.setTimeout(resolve, 150));
    expect(section.querySelector("canvas")).toBeNull();

    section.scrollIntoView({ block: "center" });

    if (webgl2Available()) {
      await vi.waitFor(
        () => {
          expect(section.querySelector("canvas")).not.toBeNull();
        },
        { timeout: 5000 },
      );
    } else {
      // Without WebGL the engine must bail out instead of leaving a dead canvas in the section.
      await new Promise(resolve => window.setTimeout(resolve, 300));
      expect(section.querySelector("canvas")).toBeNull();
    }
  });

  test("should keep a single canvas when the section leaves and re-enters the viewport", async () => {
    const section = await mountOffscreen();
    const webgl2 = webgl2Available();

    section.scrollIntoView({ block: "center" });
    if (webgl2) {
      await vi.waitFor(
        () => {
          expect(section.querySelectorAll("canvas")).toHaveLength(1);
        },
        { timeout: 5000 },
      );
    } else {
      await new Promise(resolve => window.setTimeout(resolve, 300));
    }

    window.scrollTo(0, 0);
    await new Promise(resolve => window.setTimeout(resolve, 150));
    section.scrollIntoView({ block: "center" });
    await new Promise(resolve => window.setTimeout(resolve, 250));

    expect(section.querySelectorAll("canvas")).toHaveLength(webgl2 ? 1 : 0);
  });
});
