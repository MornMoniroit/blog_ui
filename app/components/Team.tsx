"use client";

export default function Team() {
  const names = ['Marvin McKinney','Theresa Webb','Esther Howard','Kristin Watson'];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Our Editorial Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {names.map((name) => (
          <div key={name} className="bg-white dark:bg-zinc-900 rounded-lg p-4 text-center shadow-sm">
            <img src="/images/author.svg" alt="avatar" className="mx-auto w-24 h-24 rounded-full mb-3" />
            <div className="font-semibold">{name}</div>
            <div className="text-sm text-gray-500">Editor</div>
          </div>
        ))}
      </div>
    </div>
  );
}
