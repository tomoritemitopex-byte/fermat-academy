'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface FlaggedQA {
  id: number;
  user_id: number | null;
  lesson_id: number;
  question: string;
  answer: string;
  resolved: boolean;
}

export default function FlaggedQAPage() {
  const router = useRouter();
  const [items, setItems] = useState<FlaggedQA[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/admin/flagged-qa')
      .then(async (r) => {
        if (r.status === 401) {
          router.push('/login');
          return;
        }
        if (!r.ok) {
          setError(true);
          return;
        }
        const data = await r.json();
        setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [router]);

  async function resolve(id: number) {
    const res = await fetch('/api/admin/flagged-qa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  if (loading) {
    return <div className="text-center py-12 text-gray-500">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
        <p className="text-5xl mb-4">📡</p>
        <p className="text-gray-700 text-lg font-semibold">The flagged Q&amp;A list is not responding right now.</p>
        <p className="text-gray-400 text-sm mt-2">
          Usually a connection hiccup — nothing is lost.{' '}
          <a href="/admin/flagged-qa" className="text-purple-500 hover:underline font-medium">Try again</a>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Flagged Q&A</h1>
      {items.length > 0 ? (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="mb-3">
                <p className="text-sm text-gray-500 mb-1">Question</p>
                <p className="text-gray-900">{item.question}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">AI Answer</p>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg text-sm">{item.answer}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  Lesson #{item.lesson_id}
                  {item.user_id && ` · User #${item.user_id}`}
                </span>
                <button
                  onClick={() => resolve(item.id)}
                  className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-700"
                >
                  Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm border">
          <p className="text-lg">No flagged Q&A to review.</p>
        </div>
      )}
    </div>
  );
}
