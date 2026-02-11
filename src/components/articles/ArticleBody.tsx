"use client";

import Markdown from "react-markdown";

export function ArticleBody({ content }: { content: string }) {
  return (
    <div className="prose prose-invert max-w-none">
      <Markdown
        components={{
          h2: ({ children }) => (
            <h2 className="font-headline text-xl sm:text-2xl text-mars-dust font-bold mt-8 mb-4">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="font-headline text-lg text-mars-gold font-semibold mt-6 mb-3">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-mars-dust/90 text-base sm:text-lg leading-relaxed mb-4">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="text-mars-gold font-semibold">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="text-mars-muted italic">{children}</em>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-mars-red pl-4 my-4 text-mars-gold italic">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside space-y-1 mb-4 text-mars-dust/90">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside space-y-1 mb-4 text-mars-dust/90">
              {children}
            </ol>
          ),
          hr: () => (
            <hr className="border-mars-border my-8" />
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
