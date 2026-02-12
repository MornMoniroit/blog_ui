"use client";
import Link from 'next/link';
import { Article } from '@/context/BlogContext';

type Props = { article?: Article };

export default function Hero({ article }: Props) {
  const image = article?.image || '/images/hero.svg';

  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg overflow-hidden min-h-[500px]">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="relative flex flex-col lg:flex-row items-center justify-between p-8 md:p-12">
        {/* Left Content */}
        <div className="flex-1 text-white mb-8 lg:mb-0">
          <div className="flex items-center justify-center lg:justify-start mb-6">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
              </svg>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center lg:text-left">WELCOME TO HackerBook BLOG</h2>
          <p className="text-center lg:text-left text-blue-100 max-w-md mx-auto lg:mx-0">Description & Details about page.</p>
        </div>

        {/* Right Image with Card */}
        <div className="flex-1 flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            {/* Background card */}
            <div className="absolute inset-0 bg-white rounded-2xl transform rotate-3 shadow-xl"></div>
            
            {/* Main image card */}
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gray-300 overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
              </div>
              
              {/* Card content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Slider Title Number One</h3>
                <p className="text-sm text-gray-600 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <Link href={article ? `/article/${article.id}` : '/'} className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition">
                  READ MORE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
