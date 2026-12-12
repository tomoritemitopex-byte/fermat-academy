export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in" aria-busy="true" aria-label="Loading lessons">
      <div className="text-center mb-12">
        <div className="h-10 w-64 mx-auto rounded-2xl bg-gray-200 animate-pulse mb-3" />
        <div className="h-4 w-80 mx-auto rounded bg-gray-100 animate-pulse" />
      </div>

      <div className="space-y-16">
        {['SS1', 'SS2', 'SS3'].map((level) => (
          <section key={level}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-8 w-16 rounded-full bg-gray-200 animate-pulse" />
              <div className="h-px flex-1 bg-gray-100" />
              <div className="h-4 w-20 rounded bg-gray-100 animate-pulse" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-200 animate-pulse" />
                    <div className="h-4 w-24 rounded bg-gray-100 animate-pulse" />
                  </div>
                  <div className="h-5 w-3/4 rounded bg-gray-200 animate-pulse mb-3" />
                  <div className="h-3 w-full rounded bg-gray-100 animate-pulse mb-2" />
                  <div className="h-3 w-5/6 rounded bg-gray-100 animate-pulse" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="text-center text-gray-400 text-sm mt-10">Loading the lesson library…</p>
    </div>
  );
}
