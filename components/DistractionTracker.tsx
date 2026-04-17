"use client";

import { useEffect, useRef } from "react";

interface DistractionTrackerProps {
  running: boolean;
  onDistractedSeconds: (seconds: number) => void;
}

export function DistractionTracker({
  running,
  onDistractedSeconds,
}: DistractionTrackerProps) {
  const hiddenSinceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      hiddenSinceRef.current = null;
      return;
    }

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        hiddenSinceRef.current = Date.now();
        return;
      }

      if (hiddenSinceRef.current) {
        const seconds = Math.floor((Date.now() - hiddenSinceRef.current) / 1000);
        if (seconds > 0) {
          onDistractedSeconds(seconds);
        }
      }
      hiddenSinceRef.current = null;
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [onDistractedSeconds, running]);

  return null;
}
