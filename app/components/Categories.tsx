"use client";

export default function Categories() {
  const cats = ['Business','Health','World','Sports','Culture'];

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4">
      {cats.map((cat) => (
        <div key={cat} className="bg-white dark:bg-zinc-900 rounded-lg p-4 shadow-sm">
          <div className="h-24 bg-gray-200 dark:bg-zinc-800 rounded-md mb-3" />
          <div className="text-sm font-semibold">{cat}</div>
        </div>
      ))}
    </div>
  );
}
