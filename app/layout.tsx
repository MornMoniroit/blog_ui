import { BlogProvider } from '@/context/BlogContext';
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans">
        <BlogProvider>
          <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-16">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition">
                HackerBook
              </Link>
              <div className="flex items-center space-x-6">
                <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition">
                  Home
                </Link>
                <Link href="/admin" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 font-medium transition shadow-md hover:shadow-lg">
                  Admin
                </Link>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-screen">
            {children}
          </main>
          <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16 py-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-gray-600 dark:text-gray-400">
              <p>&copy; 2025 HackerBook Blog. All rights reserved.</p>
            </div>
          </footer>
        </BlogProvider>
      </body>
    </html>
  );
}