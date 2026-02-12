"use client";
import { useBlog, Comment } from '@/context/BlogContext';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function ArticlePage() {
  const { id } = useParams();
  const { getArticle, toggleLike, addComment, deleteComment } = useBlog();
  const [commentText, setCommentText] = useState('');
  
  const article = getArticle(id as string);

  if (!article) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Article not found</h1>
        <Link href="/" className="text-blue-600 hover:underline">Back to home</Link>
      </div>
    );
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: uuidv4(),
      author: 'You',
      text: commentText,
      date: new Date().toLocaleDateString('en-UK', { 
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      avatar: 'Y'
    };

    addComment(article.id, newComment);
    setCommentText('');
  };

  return (
    <article className="max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {article.title}
        </h1>
        
        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white font-semibold text-xs">
              {article.author?.charAt(0) || 'A'}
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">{article.author || 'Anonymous'}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <time>{article.date}</time>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold">❤️</span>
            <span className="font-semibold text-gray-900 dark:text-white">{article.likes}</span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
        <div 
          className="w-full aspect-video bg-cover bg-center"
          style={{ backgroundImage: `url(${article.image || '/images/placeholder.svg'})` }}
        />
      </div>

      {/* Content */}
      <div className="prose dark:prose-invert max-w-none mb-8">
        <div className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
          {article.content}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 py-6 border-y border-gray-200 dark:border-gray-700 mb-8">
        <button
          onClick={() => toggleLike(article.id)}
          className={`flex-1 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
            article.liked
              ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-lg">{article.liked ? '❤️' : '🤍'}</span>
          {article.likes} Likes
        </button>
        <button className="flex-1 py-3 rounded-lg font-semibold transition text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center gap-2">
          <span className="text-lg">💬</span>
          {article.commentCount} Comments
        </button>
        <button className="flex-1 py-3 rounded-lg font-semibold transition text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center gap-2">
          <span className="text-lg">↗️</span>
          Share
        </button>
      </div>

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="mb-12">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">TAGS</h3>
          <div className="flex flex-wrap gap-3">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/?tag=${tag}`}
                className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-semibold hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Comments ({article.commentCount})</h2>

        {/* Add Comment Form */}
        <form onSubmit={handleAddComment} className="mb-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 resize-none"
            rows={3}
          />
          <button
            type="submit"
            disabled={!commentText.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Post Comment
          </button>
        </form>

        {/* Comments List */}
        {article.comments.length > 0 ? (
          <div className="space-y-6">
            {article.comments.map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {comment.avatar || comment.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900 dark:text-white">{comment.author}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{comment.date}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">{comment.text}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <button className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition">
                      👍 Like
                    </button>
                    <button className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition">
                      💬 Reply
                    </button>
                    {comment.author === 'You' && (
                      <button
                        onClick={() => deleteComment(article.id, comment.id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold transition"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">No comments yet. Be the first to comment!</p>
        )}
      </div>

      {/* Back link */}
      <div className="mt-12">
        <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
          ← Back to feed
        </Link>
      </div>
    </article>
  );
}