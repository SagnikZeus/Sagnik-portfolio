"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useInView — returns [ref, isInView]
 * Once element enters viewport, isInView becomes true and stays true.
 * @param {number} threshold  0–1, default 0.15
 * @param {string} rootMargin CSS margin, default "0px 0px -60px 0px"
 */
export function useInView(threshold = 0.15, rootMargin = "0px 0px -60px 0px") {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isInView];
}
