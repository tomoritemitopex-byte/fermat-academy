export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in" aria-busy="true" aria-label="Loading lesson">
      <div className="flex items-center gap-2 text-sm mb-6" aria-hidden="true">
        <div className="h-3 w-14 rounded bg-gray-100 animate-pulse" />
        <div className="h-3 w-32 rounded bg-gray-100 animate-pulse" />
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 mb-8">
        <div className="h-8 w-3/4 rounded-2xl bg-gray-200 animate-pulse mb-4" />
        <div className="flex gap-2 mb-6" aria-hidden="true">
          <div className="h-6 w-16 rounded-full bg-gray-100 animate-pulse" />
          <div className="h-6 w-20 rounded-full bg-gray-100 animate-pulse" />
        </div>
        <div className="space-y-3" aria-hidden="true">
          <div className="h-3 w-full rounded bg-gray-100 animate-pulse" />
          <div className="h-3 w-11/12 rounded bg-gray-100 animate-pulse" />
          <div className="h-3 w-4/5 rounded bg-gray-100 animate-pulse" />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <div className="space-y-3" aria-hidden="true">
          <div className="h-3 w-full rounded bg-gray-100 animate-pulse" />
          <div className="h-3 w-10/12 rounded bg-gray-100 animate-pulse" />
          <div className="h-3 w-11/12 rounded bg-gray-100 animate-pulse" />
          <div className="h-40 w-full rounded-2xl bg-gray-100 animate-pulse" />
        </div>
      </div>

      <p className="text-center text-gray-400 text-sm mt-8">Opening your lesson…</p>
    </div>
  );
}
