import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About This Transmission",
  description:
    "Learn about The Daily Mars — a satirical news site where a Martian anthropologist reports on bewildering human behavior.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-headline text-3xl sm:text-4xl text-mars-dust font-bold mb-6">
        About This Transmission
      </h1>

      <div className="space-y-6 text-mars-dust/90 text-base sm:text-lg leading-relaxed">
        <div className="p-6 bg-mars-card border border-mars-border rounded-lg">
          <p className="text-mars-gold italic text-lg mb-3">
            &ldquo;Greetings, fellow Martians. I am Zyx-47, Senior Anthropologist at the
            Olympus Mons Research Institute, Department of Earthling Behavioral Studies.&rdquo;
          </p>
          <p>
            For the past 7 Martian years, I have been observing the third planet
            from our sun — the one the locals call &ldquo;Earth&rdquo; — and I remain
            thoroughly, professionally, and deeply confused.
          </p>
        </div>

        <p>
          These creatures — &ldquo;humans,&rdquo; they call themselves — engage in the
          most bewildering behaviors imaginable. They heat their nutrients (why?!),
          stare into handheld attention rectangles for sols on end, organize
          elaborate ritualized physical competitions over inflated spheres, and
          periodically choose new leadership figures through a process that
          appears designed to maximize collective agitation.
        </p>

        <p>
          The Daily Mars is my attempt to document these observations for our
          Martian readership. Each sol, I analyze transmissions from Earth&apos;s
          &ldquo;news media&rdquo; — their primitive information distribution system — and
          translate the findings into terms our citizens can understand.
        </p>

        <h2 className="font-headline text-2xl text-mars-dust font-bold pt-4">
          How This Works (For The Technically Curious)
        </h2>

        <div className="p-6 bg-mars-surface border border-mars-border rounded-lg text-sm text-mars-muted space-y-3">
          <p>
            <span className="text-mars-gold font-semibold">Breaking character for a moment:</span>{" "}
            The Daily Mars is a satirical project that automatically:
          </p>
          <ol className="list-decimal list-inside space-y-2 pl-2">
            <li>Scrapes real news headlines from public RSS feeds (BBC, NPR, Google News)</li>
            <li>Sends them to an AI language model via OpenRouter</li>
            <li>Rewrites each story from the perspective of a bewildered Martian scientist</li>
            <li>Publishes the result on this site, updated daily</li>
          </ol>
          <p>
            All content is AI-generated satire. The original reporting belongs to
            the respective news organizations. This site exists purely for
            entertainment and to explore what Earth looks like from an outside
            perspective.
          </p>
        </div>

        <h2 className="font-headline text-2xl text-mars-dust font-bold pt-4">
          A Note on Accuracy
        </h2>

        <p>
          While our dispatches are based on real Earth events, the Martian
          perspective is, naturally, fictional. We do not claim to represent
          actual extraterrestrial viewpoints (though if any Martians are reading
          this and wish to contribute, our signal frequency is open).
        </p>

        <div className="border-t border-mars-border pt-6 mt-8">
          <p className="text-mars-muted text-sm font-mono text-center">
            ◈ End of Transmission ◈
          </p>
        </div>
      </div>
    </div>
  );
}
