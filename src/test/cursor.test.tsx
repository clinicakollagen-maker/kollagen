import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Cursor } from "@/components/site/Cursor";

const media = (query: string) => ({
  matches: query.includes("pointer: fine"),
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
});

const px = (transform: string) => {
  const match = /translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(transform);
  return { x: Number(match?.[1]), y: Number(match?.[2]) };
};
const scaleOf = (transform: string) => Number(/scale\(([-\d.]+)\)/.exec(transform)?.[1]);

describe("Cursor", () => {
  let frames: FrameRequestCallback[] = [];
  let now = 0;

  beforeEach(() => {
    frames = [];
    now = 0;
    Object.defineProperty(window, "matchMedia", { writable: true, value: media });
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal("cancelAnimationFrame", () => {});
    vi.spyOn(performance, "now").mockImplementation(() => now);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  function frame() {
    now += 16;
    const pending = frames;
    frames = [];
    act(() => pending.forEach((cb) => cb(now)));
  }

  function moveTo(target: EventTarget, x: number, y: number) {
    act(() => {
      target.dispatchEvent(new MouseEvent("mousemove", { clientX: x, clientY: y, bubbles: true }));
    });
  }

  it("trails behind the pointer, then settles on it without stretching", () => {
    const { container } = render(<Cursor />);
    const cursor = container.querySelector(".morph-cursor") as HTMLElement;
    expect(cursor).not.toBeNull();

    moveTo(window, 100, 100);
    frame();
    expect(px(cursor.style.transform)).toEqual({ x: 100, y: 100 });
    expect(scaleOf(cursor.style.transform)).toBe(1);

    moveTo(window, 500, 300);
    frame();
    const lagging = px(cursor.style.transform);
    expect(lagging.x).toBeGreaterThan(100);
    expect(lagging.x).toBeLessThan(400);
    expect(lagging.y).toBeGreaterThan(100);
    expect(lagging.y).toBeLessThan(300);

    for (let i = 0; i < 80; i += 1) frame();
    const settled = px(cursor.style.transform);
    expect(settled.x).toBeCloseTo(500, 0);
    expect(settled.y).toBeCloseTo(300, 0);
  });

  it("grows uniformly over a clickable element and shrinks back", () => {
    const { container } = render(
      <>
        <Cursor />
        <button type="button">Записаться</button>
      </>,
    );
    const cursor = container.querySelector(".morph-cursor") as HTMLElement;
    const button = container.querySelector("button") as HTMLButtonElement;

    moveTo(button, 200, 200);
    for (let i = 0; i < 40; i += 1) frame();
    expect(scaleOf(cursor.style.transform)).toBeCloseTo(1.9, 1);

    moveTo(window, 200, 200);
    for (let i = 0; i < 40; i += 1) frame();
    expect(scaleOf(cursor.style.transform)).toBeCloseTo(1, 1);
  });
});
