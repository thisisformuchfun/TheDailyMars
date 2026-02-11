import Link from "next/link";

const CATEGORY_COLORS: Record<string, string> = {
  politics: "bg-blue-900/40 text-blue-300",
  science: "bg-emerald-900/40 text-emerald-300",
  technology: "bg-violet-900/40 text-violet-300",
  conflict: "bg-red-900/40 text-red-300",
  environment: "bg-green-900/40 text-green-300",
  culture: "bg-purple-900/40 text-purple-300",
  sports: "bg-orange-900/40 text-orange-300",
  business: "bg-yellow-900/40 text-yellow-300",
  health: "bg-pink-900/40 text-pink-300",
  oddities: "bg-amber-900/40 text-amber-300",
};

export function CategoryBadge({
  category,
  linked = true,
}: {
  category: string;
  linked?: boolean;
}) {
  const colorClass = CATEGORY_COLORS[category] ?? "bg-mars-border text-mars-muted";
  const baseClass = `inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${colorClass}`;

  if (linked) {
    return (
      <Link href={`/category/${category}`} className={`${baseClass} hover:opacity-80 transition-opacity`}>
        {category}
      </Link>
    );
  }

  return <span className={baseClass}>{category}</span>;
}
