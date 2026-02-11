// Sol date calculation
// Using Mars Science Laboratory landing as epoch: Aug 6, 2012
// 1 sol ≈ 24h 39m 35.244s = 88775.244 seconds

const MSL_EPOCH = new Date("2012-08-06T05:17:57Z").getTime();
const SOL_MS = 88775.244 * 1000;

export function earthToSol(date: Date = new Date()): number {
  const diff = date.getTime() - MSL_EPOCH;
  return Math.floor(diff / SOL_MS);
}

export function formatSolDate(date: Date = new Date()): string {
  const sol = earthToSol(date);
  return `Sol ${sol.toLocaleString()}`;
}

// Slug generation
export function generateSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60)
    .replace(/-$/, "");

  const hash = Date.now().toString(36).slice(-4);
  return `${base}-${hash}`;
}

// Truncate text to a max length
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).trimEnd() + "…";
}

// Format relative time
export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
