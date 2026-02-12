"use client";

export default function Cta() {
  return (
    <div className="max-w-4xl mx-auto text-center py-8">
      <div className="bg-orange-50 dark:bg-orange-900/30 rounded-lg p-6">
        <h3 className="text-lg font-bold">Stay updated with the latest stories</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Subscribe to our newsletter for weekly highlights.</p>
        <div className="mt-4 flex justify-center gap-0">
          <input placeholder="Enter your email" className="px-3 py-2 border rounded-l-md w-64" />
          <button className="px-4 py-2 bg-orange-500 text-white rounded-r-md">Subscribe</button>
        </div>
      </div>
    </div>
  );
}
