"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scrolls the window to (0, 0) on every pathname change.
 * Skips reset when the URL has a hash anchor (e.g. /#services)
 * so the browser can natively scroll to that element.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // If there's a hash in the URL let the browser handle anchor scrolling
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
