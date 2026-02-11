export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Featured skeleton */}
      <div className="bg-mars-card border border-mars-border rounded-lg p-8 mb-10 animate-pulse">
        <div className="h-4 w-32 bg-mars-border rounded mb-4" />
        <div className="h-10 w-3/4 bg-mars-border rounded mb-3" />
        <div className="h-6 w-1/2 bg-mars-border rounded mb-4" />
        <div className="h-4 w-full bg-mars-border rounded mb-2" />
        <div className="h-4 w-2/3 bg-mars-border rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="bg-mars-card border border-mars-border rounded-lg p-5 animate-pulse"
          >
            <div className="h-3 w-20 bg-mars-border rounded mb-3" />
            <div className="h-6 w-full bg-mars-border rounded mb-2" />
            <div className="h-6 w-3/4 bg-mars-border rounded mb-3" />
            <div className="h-4 w-full bg-mars-border rounded mb-1" />
            <div className="h-4 w-2/3 bg-mars-border rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
