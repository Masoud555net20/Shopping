import Link from 'next/link';
import { articles } from '@/data/articles';

export default function BlogIndexPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center mb-12">
        وبلاگ فناوری
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <Link href={`/blog/${article.slug}`} key={article.slug}>
            <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col">
              <div className="p-6 flex-grow">
                <h2 className="text-2xl font-bold mb-2">{article.title}</h2>
                <p className="text-gray-400 mb-4">{article.summary}</p>
              </div>
              <div className="p-6 bg-gray-900">
                <p className="text-sm text-gray-500">نویسنده: {article.author}</p>
                <p className="text-sm text-gray-500">تاریخ: {article.date}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
