"use client";
import Link from 'next/link';
import { Article } from '@/context/BlogContext';
import { useState } from 'react';

type Props = { articles?: Article[] };

export default function ArticleSlider({ articles = [] }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Display 3 articles per view, cycle through articles
  const itemsPerSlide = 3;
  const maxSlide = Math.max(0, Math.ceil(articles.length / itemsPerSlide) - 1);

  const visibleArticles = articles.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  );

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) > maxSlide ? 0 : prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1) < 0 ? maxSlide : prev - 1);
  };

  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Articles</h2>
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            aria-label="Previous slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            aria-label="Next slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleArticles.map((article) => (
          <Link href={`/article/${article.id}`} key={article.id} className="group">
            <div className="bg-white dark:bg-zinc-900 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
              <div className="aspect-video bg-gray-300 dark:bg-gray-700 overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition duration-300"
                  style={{ backgroundImage: `url(${article.image || '/images/placeholder.svg'})` }}
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {article.content?.substring(0, 100) || ''}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{article.author || 'Anonymous'}</span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-500">{article.date}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Slide indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: maxSlide + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-2 h-2 rounded-full transition ${
              i === currentSlide ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
