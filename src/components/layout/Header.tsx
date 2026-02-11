import Link from "next/link";
import { MarsDate } from "@/components/ui/MarsDate";

export function Header() {
  return (
    <header className="border-b border-mars-border bg-mars-surface sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-xs font-mono text-mars-muted border-b border-mars-border">
          <MarsDate />
          <span className="hidden sm:inline">Olympus Mons Research Institute • Dept. of Earthling Behavioral Studies</span>
        </div>

        {/* Masthead */}
        <div className="py-4 sm:py-6 text-center">
          <Link href="/" className="inline-block">
            <div className="flex items-center justify-center gap-3 mb-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-mars-red flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-lg">M</span>
              </div>
              <h1 className="font-headline text-3xl sm:text-5xl font-bold text-mars-dust tracking-tight">
                THE DAILY MARS
              </h1>
            </div>
            <p className="text-mars-muted text-xs sm:text-sm italic">
              Dispatches from Olympus Mons for the Bewildered Martian
            </p>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex items-center justify-center gap-1 sm:gap-2 pb-3 overflow-x-auto text-sm">
          <NavLink href="/">Latest</NavLink>
          <NavLink href="/category/politics">Politics</NavLink>
          <NavLink href="/category/science">Science</NavLink>
          <NavLink href="/category/technology">Technology</NavLink>
          <NavLink href="/category/culture">Culture</NavLink>
          <NavLink href="/category/conflict">Conflict</NavLink>
          <NavLink href="/category/sports">Sports</NavLink>
          <NavLink href="/category/oddities">Oddities</NavLink>
          <NavLink href="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-3 py-1.5 rounded-md text-mars-muted hover:text-mars-dust hover:bg-mars-card transition-colors whitespace-nowrap"
    >
      {children}
    </Link>
  );
}
