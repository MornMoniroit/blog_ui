"use client";
import { useBlog } from '@/context/BlogContext';
import Link from 'next/link';

export default function AdminDashboard() {
  const { articles, deleteArticle } = useBlog();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Link href="/admin/add" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + New Article
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 border-b font-medium">Title</th>
              <th className="p-4 border-b font-medium">Date</th>
              <th className="p-4 border-b font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(articles || []).map((article) => (
              <tr key={article.id} className="hover:bg-gray-50">
                <td className="p-4 border-b">{article.title}</td>
                <td className="p-4 border-b text-gray-500">{article.date}</td>
                <td className="p-4 border-b text-right space-x-2">
                  <Link href={`/admin/edit/${article.id}`} className="text-blue-600 hover:underline">
                    Edit
                  </Link>
                  <button 
                    onClick={() => deleteArticle(article.id)}
                    className="text-red-600 hover:underline ml-4"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {articles.length === 0 && (
          <div className="p-8 text-center text-gray-500">No articles found. Add one!</div>
        )}
      </div>
    </div>
  );
}