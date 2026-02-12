"use client";
import { useBlog, Article } from '@/context/BlogContext';
import FeedCard from './FeedCard';
import { useEffect, useState } from 'react';

export default function Feed() {
  const { articles, toggleLike } = useBlog();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (articles.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 dark:text-gray-400">No articles yet</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {articles.map((article) => (
        <FeedCard 
          key={article.id} 
          article={article}
          onToggleLike={toggleLike}
        />
      ))}
    </div>
  );
}
