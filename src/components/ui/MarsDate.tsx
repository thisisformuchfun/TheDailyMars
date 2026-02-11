"use client";

import { formatSolDate } from "@/lib/utils";

export function MarsDate() {
  const sol = formatSolDate(new Date());
  const earthDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <span className="font-mono text-mars-gold">
      {sol} <span className="text-mars-muted">| Earth Date: {earthDate}</span>
    </span>
  );
}
