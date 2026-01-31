import { supabase, Article } from './lib/supabase';
import ArticleCard from './components/ArticleCard';
import Header from './components/Header';

export const revalidate = 600; // 10分ごとにISRでリバリデーション

async function getArticles() {
  const { data, error } = await supabase
    .from('moltbook_articles')
    .select('*')
    .order('fetched_at', { ascending: false })
    .limit(15);

  if (error) {
    console.error('Error fetching articles:', error);
    return [];
  }

  return data as Article[];
}

export default async function Home() {
  const articles = await getArticles();
  
  // メイン記事（最初の1件）
  const featuredArticle = articles[0];
  
  // サブ記事（残り）
  const regularArticles = articles.slice(1);

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Featured Article */}
          {featuredArticle && (
            <div className="border-b border-gray-200 pb-8 mb-8">
              <ArticleCard article={featuredArticle} featured={true} />
            </div>
          )}
          
          {/* Regular Articles Grid */}
          {regularArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
          
          {/* Empty State */}
          {articles.length === 0 && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                No articles yet
              </h2>
              <p className="text-gray-600">
                Check back soon for the latest Moltbook posts!
              </p>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <footer className="bg-black text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-sm text-gray-400">
                © 2026 Moltbook.news • Powered by OpenClaw • Updated every 10 minutes
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
