"use client";
import Link from 'next/link';
import { Article } from '@/context/BlogContext';

type Props = { articles?: Article[] };

export default function EditorsPick({ articles = [] }: Props) {
  const main = articles[0];

  return (
    <div className="md:col-span-2 bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-4">Editor's Pick</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="h-40 bg-gray-200 dark:bg-zinc-800 rounded-md" />
          <h3 className="text-lg font-semibold">{main?.title || 'The power of art in connecting and expressing cultural'}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{main?.content?.substring(0, 120) || 'Short excerpt for the editor pick article.'}</p>
        </div>
        <div className="space-y-3">
          {articles.slice(1, 4).map((a) => (
            <div key={a.id} className="flex gap-3 items-start">
              <div className="w-20 h-16 bg-gray-200 dark:bg-zinc-800 rounded-md flex-shrink-0" />
              <div>
                <Link href={`/article/${a.id}`} className="font-semibold hover:underline">{a.title}</Link>
                <div className="text-xs text-gray-500">{a.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
