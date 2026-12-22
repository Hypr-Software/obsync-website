import { afterEach, describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";

import { HeroStream } from "./hero-stream";

const STREAM_ROOT_SELECTOR = '[class*="min-h-[240px]"]';

const streamRoot = (root: ParentNode) => root.querySelector(STREAM_ROOT_SELECTOR);

const idleDeadline = (): IdleDeadline => ({ didTimeout: false, timeRemaining: () => 50 });

const webgl2Available = () => {
  const probe = document.createElement("canvas");
  const context = probe.getContext("webgl2");
  if (!context) return false;
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
};

interface IdleCall {
  callback: IdleRequestCallback;
  options?: IdleRequestOptions;
}

const stubIdle = () => {
  const calls: IdleCall[] = [];
  const requestIdleCallback = vi.fn(
    (callback: IdleRequestCallback, options?: IdleRequestOptions) => {
      calls.push({ callback, options });
      return 1;
    },
  );
  const cancelIdleCallback = vi.fn();
  vi.stubGlobal("requestIdleCallback", requestIdleCallback);
  vi.stubGlobal("cancelIdleCallback", cancelIdleCallback);
  return { calls, cancelIdleCallback };
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("HeroStream", () => {
  test(
    "should keep only the CSS poster until the idle callback runs",
    { timeout: 15000 },
    async () => {
      const { calls } = stubIdle();

      const { container } = await render(<HeroStream />);

      expect(container.querySelector(".hero-stream-poster")).not.toBeNull();
      expect(streamRoot(container)).toBeNull();
      expect(container.querySelector("canvas")).toBeNull();
      expect(calls[0]?.options).toEqual({ timeout: 2000 });

      await new Promise(resolve => window.setTimeout(resolve, 50));
      expect(streamRoot(container)).toBeNull();

      const run = calls[0]?.callback;
      if (!run) throw new Error("HeroStream did not schedule an idle callback");
      run(idleDeadline());

      const webgl2 = webgl2Available();
      await vi.waitFor(
        () => {
          expect(streamRoot(container)).not.toBeNull();
          if (webgl2) expect(container.querySelector("canvas")).not.toBeNull();
        },
        { timeout: 5000 },
      );

      if (!webgl2) {
        // Without WebGL the stream must bail out instead of leaving a dead canvas behind.
        expect(container.querySelector("canvas")).toBeNull();
      }
    },
  );

  test(
    "should mount the stream after a 1.2 second timer when requestIdleCallback is unavailable",
    { timeout: 15000 },
    async () => {
      vi.stubGlobal("requestIdleCallback", undefined);
      const setTimeoutSpy = vi.spyOn(window, "setTimeout");

      const { container } = await render(<HeroStream />);

      expect(container.querySelector(".hero-stream-poster")).not.toBeNull();
      expect(streamRoot(container)).toBeNull();
      expect(container.querySelector("canvas")).toBeNull();
      expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 1200);

      await vi.waitFor(
        () => {
          expect(streamRoot(container)).not.toBeNull();
        },
        { timeout: 4000 },
      );
    },
  );

  test("should cancel the pending idle callback on unmount", async () => {
    const { calls, cancelIdleCallback } = stubIdle();

    const { container, unmount } = await render(<HeroStream />);
    expect(calls).toHaveLength(1);
    expect(cancelIdleCallback).not.toHaveBeenCalled();

    await unmount();

    expect(cancelIdleCallback).toHaveBeenCalledWith(1);
    expect(container.querySelector("canvas")).toBeNull();
  });
});
