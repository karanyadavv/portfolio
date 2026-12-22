"use client";

import { initAnalytics } from "@/lib/analytics";
import { useEffect } from "react";

export default function PostHogInit() {
  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      if (cancelled) return;
      void initAnalytics();
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(schedule, { timeout: 4000 });
    } else {
      timeoutId = setTimeout(schedule, 1);
    }

    return () => {
      cancelled = true;

      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return null;
}
