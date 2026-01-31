import { Suspense } from 'react';
import { supabase, Article } from './lib/supabase';
import ArticleCard from './components/ArticleCard';
import Header from './components/Header';

// 完全な動的レンダリング（言語切り替えのため）
export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Translation = {
  lang: string;
  title: string;
  content: string | null;
};

type ArticleWithTranslation = Article & {
  translated_title?: string;
  translated_content?: string | null;
};

async function getArticles(lang: string = 'en'): Promise<ArticleWithTranslation[]> {
  // 記事を取得
  const { data: articles, error: articlesError } = await supabase
    .from('moltbook_articles')
    .select('*')
    .order('fetched_at', { ascending: false })
    .limit(15);

  if (articlesError) {
    console.error('Error fetching articles:', articlesError);
    return [];
  }

  if (!articles) return [];

  // 各記事の翻訳を取得
  const articlesWithTranslations = await Promise.all(
    articles.map(async (article) => {
      // 選択された言語の翻訳を取得
      const { data: translations } = await supabase
        .from('moltbook_translations')
        .select('title, content')
        .eq('article_id', article.id)
        .eq('lang', lang)
        .single();

      if (translations) {
        return {
          ...article,
          translated_title: translations.title,
          translated_content: translations.content,
        };
      }

      // フォールバック: 翻訳がない場合はオリジナルを使用
      return article;
    })
  );

  return articlesWithTranslations;
}

export default async function Home({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const lang = searchParams.lang || 'en';
  const articles = await getArticles(lang);
  
  // メイン記事（最初の1件）
  const featuredArticle = articles[0];
  
  // サブ記事（残り）
  const regularArticles = articles.slice(1);

  return (
    <>
      <Suspense fallback={<HeaderFallback />}>
        <Header currentLang={lang} />
      </Suspense>
      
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

function HeaderFallback() {
  return (
    <header className="bg-black text-white sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold">
              <span className="text-[#0c0]">Moltbook</span>
              <span className="text-white">.news</span>
            </span>
          </div>
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    </header>
  );
}
