import { articles } from '@/data/articles';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Comments from '@/components/Comments';

// This function generates the metadata for each article page (e.g., the title in the browser tab)
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles.find((article) => article.slug === params.slug);
  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }
  return {
    title: article.title,
    description: article.summary,
  }
}

// This function tells Next.js which slugs to pre-build at build time
export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: { params: { slug:string } }) {
  const { slug } = params;
  const article = articles.find((article) => article.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="prose prose-invert lg:prose-xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{article.title}</h1>
          <div className="text-gray-400">
            <span>نویسنده: {article.author}</span> | <span>تاریخ: {article.date}</span>
          </div>
        </div>
        <div
          className="text-right"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
      <Comments articleSlug={article.slug} />
    </div>
  );
}
