"use client";
import Link from 'next/link';
import { Article } from '@/context/BlogContext';
import { useState } from 'react';

type Props = { article: Article; onToggleLike: (id: string) => void };

export default function FeedCard({ article, onToggleLike }: Props) {
  const [showAllComments, setShowAllComments] = useState(false);
  const displayedComments = showAllComments ? article.comments : article.comments.slice(0, 2);
  const hiddenCommentsCount = Math.max(0, article.comments.length - 2);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition mb-4">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {article.author?.charAt(0) || 'A'}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{article.author || 'Anonymous'}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{article.date}</p>
            </div>
          </div>
          <div className="inline-block bg-gray-100 dark:bg-gray-700 text-xs px-3 py-1 rounded-full text-gray-700 dark:text-gray-300 font-semibold">
            {article.category || 'Uncategorized'}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{article.title}</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 line-clamp-3">
          {article.content}
        </p>
      </div>

      {/* Image */}
      {article.image && (
        <div className="w-full aspect-video bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${article.image})` }}
          />
        </div>
      )}

      {/* Stats */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <span className="text-red-500 font-semibold">❤️</span>
            <span className="ml-1 font-semibold text-gray-900 dark:text-white">{article.likes}</span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-semibold text-gray-900 dark:text-white">{article.commentCount}</span>
          <span className="ml-1">comments</span>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2">
        <button
          onClick={() => onToggleLike(article.id)}
          className={`flex-1 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
            article.liked
              ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-lg">{article.liked ? '❤️' : '🤍'}</span>
          Like
        </button>
        <Link
          href={`/article/${article.id}`}
          className="flex-1 py-2 rounded-lg font-semibold transition text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center gap-2"
        >
          <span className="text-lg">💬</span>
          Comment
        </Link>
        <button className="flex-1 py-2 rounded-lg font-semibold transition text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center gap-2">
          <span className="text-lg">↗️</span>
          Share
        </button>
      </div>

      {/* Comments Section */}
      {article.comments.length > 0 && (
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 space-y-3">
          {displayedComments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {comment.avatar || comment.author.charAt(0)}
              </div>
              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                <p className="font-semibold text-sm text-gray-900 dark:text-white">{comment.author}</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{comment.text}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{comment.date}</p>
              </div>
            </div>
          ))}

          {hiddenCommentsCount > 0 && !showAllComments && (
            <button
              onClick={() => setShowAllComments(true)}
              className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              View {hiddenCommentsCount} more comment{hiddenCommentsCount !== 1 ? 's' : ''}
            </button>
          )}

          {showAllComments && article.comments.length > 2 && (
            <button
              onClick={() => setShowAllComments(false)}
              className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              Show less
            </button>
          )}
        </div>
      )}

      {/* Read More */}
      <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
        <Link
          href={`/article/${article.id}`}
          className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-sm"
        >
          Read full article →
        </Link>
      </div>
    </div>
  );
}
