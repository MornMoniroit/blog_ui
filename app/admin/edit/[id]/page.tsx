"use client";
import { useState, useEffect } from 'react';
import { useBlog } from '@/context/BlogContext';
import { useRouter, useParams } from 'next/navigation';

export default function EditArticle() {
  const { id } = useParams();
  const { getArticle, updateArticle } = useBlog();
  const router = useRouter();

  const [formData, setFormData] = useState({ title: '', content: '', date: '' });

  useEffect(() => {
    const article = getArticle(id as string);
    if (article) {
      setFormData({ title: article.title, content: article.content, date: article.date });
    } else {
      router.push('/admin'); // Redirect if not found
    }
  }, [id, getArticle, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentArticle = getArticle(id as string);
    updateArticle(id as string, { 
      ...currentArticle!,
      ...formData, 
      id: id as string 
    });
    router.push('/admin');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Edit Article</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Reusing the same form fields as Add Page - in production, extract this to a component */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            required
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            required
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <textarea
            required
            rows={10}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          />
        </div>
        <div className="flex gap-4 pt-4">
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Changes</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2 border rounded hover:bg-gray-50">Cancel</button>
        </div>
      </form>
    </div>
  );
}