import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-mars-border bg-mars-surface mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-headline text-lg text-mars-dust font-bold mb-2">
              The Daily Mars
            </h3>
            <p className="text-mars-muted text-sm leading-relaxed">
              Your trusted source for Earth observation dispatches.
              Transmitted daily from the Olympus Mons Research Institute.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-mars-gold text-sm font-semibold mb-2 uppercase tracking-wider">
              Sections
            </h4>
            <div className="grid grid-cols-2 gap-1">
              {["politics", "science", "technology", "culture", "conflict", "sports", "health", "oddities"].map(
                (cat) => (
                  <Link
                    key={cat}
                    href={`/category/${cat}`}
                    className="text-mars-muted text-sm hover:text-mars-dust transition-colors capitalize"
                  >
                    {cat}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="text-mars-gold text-sm font-semibold mb-2 uppercase tracking-wider">
              About This Transmission
            </h4>
            <p className="text-mars-muted text-sm leading-relaxed mb-3">
              All content is AI-generated satire. Real news headlines are
              rewritten from a fictional Martian perspective for humor purposes.
            </p>
            <Link
              href="/about"
              className="text-mars-red hover:text-mars-red-hover text-sm transition-colors"
            >
              Learn more →
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-mars-border text-center">
          <p className="text-mars-muted text-xs font-mono">
            ◈ Transmitted from Olympus Mons • Signal Relay #47 • {new Date().getFullYear()} Earth Calendar ◈
          </p>
        </div>
      </div>
    </footer>
  );
}
