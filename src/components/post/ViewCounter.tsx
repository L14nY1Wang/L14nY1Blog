"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

interface ViewCounterProps {
  slug: string;
  label: string;
  increment?: boolean;
}

export function ViewCounter({ slug, label, increment = true }: ViewCounterProps) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const storageKey = `viewed:${slug}`;
    const endpoint = `/api/views/${encodeURIComponent(slug)}`;

    let alreadyViewed = false;
    try {
      alreadyViewed = sessionStorage.getItem(storageKey) !== null;
    } catch {
      alreadyViewed = false;
    }

    const shouldIncrement = increment !== false && !alreadyViewed;
    if (shouldIncrement) {
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        // sessionStorage unavailable; still record the view.
      }
    }

    async function loadViews() {
      try {
        const response = await fetch(endpoint, {
          method: shouldIncrement ? "POST" : "GET",
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = (await response.json()) as { views?: number };
        if (!cancelled && typeof data.views === "number") {
          setViews(data.views);
        }
      } catch {
        // Keep the placeholder when the request fails.
      }
    }

    void loadViews();

    return () => {
      cancelled = true;
    };
  }, [slug, increment]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{views !== null ? views.toLocaleString() : "—"}</span>
      <span>{label}</span>
    </span>
  );
}
