'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-2xl mx-auto py-20 text-center animate-fade-in" role="alert">
      <p className="text-5xl mb-4">📡</p>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">This page would not load.</h1>
      <p className="text-gray-500 mb-6">
        Usually a connection hiccup — your progress is safe. Check your connection, then try again.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={reset}
          className="bg-purple-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-purple-700 transition"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border border-gray-200 text-gray-600 font-semibold px-5 py-2.5 rounded-xl hover:border-purple-300 transition"
        >
          Back to lessons
        </Link>
      </div>
      {error.digest && <p className="text-gray-300 text-xs mt-6">Reference: {error.digest}</p>}
    </div>
  );
}
