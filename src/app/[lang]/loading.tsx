// Shown by Next.js for every page under [lang] while it loads.
// Navigation and footer come from the layout, so only the page body is a skeleton.
export default function Loading() {
  return (
    <main
      className="flex min-h-screen flex-col"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading…</span>

      {/* Hero skeleton */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 pt-20 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 animate-pulse">
          <div className="mx-auto h-8 w-3/4 max-w-xl rounded-lg bg-white/70" />
          <div className="mx-auto mt-4 h-8 w-1/2 max-w-md rounded-lg bg-white/70" />
          <div className="mx-auto mt-8 h-4 w-2/3 max-w-lg rounded bg-white/60" />
          <div className="mx-auto mt-3 h-4 w-1/2 max-w-md rounded bg-white/60" />
          <div className="mx-auto mt-10 h-12 w-48 rounded-full bg-brand-200/80" />
        </div>
      </section>

      {/* Content section skeleton */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 animate-pulse">
          <div className="mx-auto h-7 w-64 rounded-lg bg-gray-200" />
          <div className="mx-auto mt-4 h-4 w-96 max-w-full rounded bg-gray-100" />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-6">
                <div className="h-10 w-10 rounded-lg bg-brand-100" />
                <div className="mt-5 h-5 w-3/4 rounded bg-gray-200" />
                <div className="mt-3 h-3 w-full rounded bg-gray-100" />
                <div className="mt-2 h-3 w-5/6 rounded bg-gray-100" />
                <div className="mt-2 h-3 w-2/3 rounded bg-gray-100" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
