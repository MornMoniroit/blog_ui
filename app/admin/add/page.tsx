"use client";
import { useState } from 'react';
import { useBlog } from '@/context/BlogContext';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid'; 

export default function AddArticle() {
  const { addArticle } = useBlog();
  const router = useRouter();
  
  // Use simple random string if uuid isn't installed
  const generateId = () => Math.random().toString(36).substr(2, 9);

  const [formData, setFormData] = useState({ title: '', content: '', date: new Date().toISOString().split('T')[0] });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addArticle({ 
      ...formData, 
      id: generateId(),
      likes: 0,
      liked: false,
      comments: [],
      commentCount: 0
    });
    router.push('/admin');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Write New Article</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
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
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Publish</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2 border rounded hover:bg-gray-50">Cancel</button>
        </div>
      </form>
    </div>
  );
}