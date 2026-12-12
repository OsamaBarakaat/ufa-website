"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Smoothly auto-scrolls a duplicated horizontal track (`dir="ltr"`) using a
 * floating-point accumulator so sub-pixel frame increments never stall.
 */
export function useAutoScroll(
  containerRef: RefObject<HTMLDivElement | null>,
  paused: boolean,
  speedPxPerSec = 48
) {
  const floatPosRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    floatPosRef.current = el.scrollLeft;
    let animationId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!paused && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          // Keep accumulator synced if user dragged/scrolled manually
          if (Math.abs(el.scrollLeft - floatPosRef.current) > 4) {
            floatPosRef.current = el.scrollLeft;
          }
          floatPosRef.current += speedPxPerSec * dt;
          if (floatPosRef.current >= halfWidth) {
            floatPosRef.current -= halfWidth;
          }
          el.scrollLeft = floatPosRef.current;
        }
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [containerRef, paused, speedPxPerSec]);

  const scrollManual = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.55);
    const halfWidth = el.scrollWidth / 2;

    if (direction === "left" && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
      floatPosRef.current = halfWidth;
    }
    const target =
      direction === "right" ? el.scrollLeft + step : Math.max(0, el.scrollLeft - step);
    floatPosRef.current = target;
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return { scrollManual };
}
