import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-mars-red/20 flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl">🛸</span>
      </div>
      <h1 className="font-headline text-4xl text-mars-dust font-bold mb-4">
        Signal Lost
      </h1>
      <p className="text-mars-muted text-lg mb-2">
        This dispatch appears to have been lost in the void between our planets.
      </p>
      <p className="text-mars-muted text-sm mb-8 font-mono">
        Error Code: 404 — Transmission Not Found
      </p>
      <Link
        href="/"
        className="inline-block px-6 py-3 bg-mars-red text-white font-semibold rounded-lg hover:bg-mars-red-hover transition-colors"
      >
        Return to Command Center
      </Link>
    </div>
  );
}
