import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-react";

import { SignalType } from "./signal-type";

const LIT_TEXT = "Obsync";
// The ignition flickers start after `delay`; two seconds keeps the opening
// keyframe on screen long enough to observe the lit state without racing it.
const HOLD_DELAY = 2;

const computedOpacity = (element: Element) => Number.parseFloat(getComputedStyle(element).opacity);

const layersOf = (root: ParentNode, attribute: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(`[${attribute}]`));

describe("SignalType", () => {
  test("should render the filled glyph layer fully opaque when mounted", async () => {
    const { container } = await render(
      <SignalType as="h1" text={LIT_TEXT} trigger="mount" delay={HOLD_DELAY} />,
    );

    const fills = layersOf(container, "data-signal-fill");
    expect(fills).toHaveLength(LIT_TEXT.length);
    for (const fill of fills) {
      expect(computedOpacity(fill)).toBe(1);
    }
  });

  test("should hide the outline base layer while the fill is lit", async () => {
    const { container } = await render(
      <SignalType as="h1" text={LIT_TEXT} trigger="mount" delay={HOLD_DELAY} unlit="outline" />,
    );

    const bases = layersOf(container, "data-signal-base");
    expect(bases).toHaveLength(LIT_TEXT.length);
    for (const base of bases) {
      expect(computedOpacity(base)).toBe(0);
    }
  });

  test("should keep the glow layer visible on mount", async () => {
    const { container } = await render(
      <SignalType as="h1" text={LIT_TEXT} trigger="mount" delay={HOLD_DELAY} glow={1} />,
    );

    const glows = layersOf(container, "data-signal-glow");
    expect(glows).toHaveLength(LIT_TEXT.length);
    for (const glow of glows) {
      expect(computedOpacity(glow)).toBeGreaterThan(0);
    }
  });

  test("should ship lit inline styles in the server-rendered markup", () => {
    const markup = renderToStaticMarkup(<SignalType as="h1" text={LIT_TEXT} trigger="mount" />);
    const host = document.createElement("div");
    host.innerHTML = markup;

    const fills = layersOf(host, "data-signal-fill");
    const bases = layersOf(host, "data-signal-base");
    expect(fills).toHaveLength(LIT_TEXT.length);
    expect(bases).toHaveLength(LIT_TEXT.length);
    for (const fill of fills) {
      expect(fill.style.opacity).toBe("1");
    }
    for (const base of bases) {
      expect(base.style.opacity).toBe("0");
    }
  });
});
