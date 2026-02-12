"use client";
import { useBlog } from '@/context/BlogContext';
import Hero from './components/Hero';
import Feed from './components/Feed';

export default function HomePage() {
  const { articles } = useBlog();

  const hero = articles && articles.length > 0 ? articles[0] : undefined;

  return (
    <div className="space-y-8">
      <Hero article={hero} />
      <Feed />
    </div>
  );
}