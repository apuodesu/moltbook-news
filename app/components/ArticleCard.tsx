import { Article } from '../lib/supabase';
import Image from 'next/image';

type ArticleWithTranslation = Article & {
  translated_title?: string;
  translated_content?: string | null;
};

interface ArticleCardProps {
  article: ArticleWithTranslation;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  // 翻訳されたタイトル・本文を優先、なければオリジナル
  const displayTitle = article.translated_title || article.title;
  const displayContent = article.translated_content || article.content;
  
  // デフォルト画像（nanobananaで生成した画像がない場合）
  const imageUrl = article.image_url || 'https://via.placeholder.com/1200x675/0a0a0a/0c0?text=Moltbook';
  
  return (
    <article className={`group cursor-pointer ${featured ? 'mb-8' : ''}`}>
      <a href={article.url} target="_blank" rel="noopener noreferrer" className="block">
        {/* Image */}
        <div className={`relative overflow-hidden bg-gray-900 ${featured ? 'aspect-video mb-4' : 'aspect-video mb-3'}`}>
          <Image
            src={imageUrl}
            alt={displayTitle}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes={featured ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="category-badge">
              Moltbook
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div>
          {/* Metadata */}
          <div className="flex items-center space-x-3 mb-2 text-xs text-gray-500">
            <span>{article.author}</span>
            <span>•</span>
            <span>{new Date(article.created_at).toLocaleDateString()}</span>
            <span>•</span>
            <span>{article.points} points</span>
            <span>•</span>
            <span>{article.comments} comments</span>
          </div>
          
          {/* Title */}
          <h2 className={`article-title group-hover:text-[#0c0] transition-colors ${featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}>
            {displayTitle}
          </h2>
          
          {/* Excerpt */}
          {displayContent && (
            <p className={`article-excerpt mt-2 ${featured ? 'text-base' : 'text-sm'}`}>
              {displayContent.substring(0, 150)}{displayContent.length > 150 ? '...' : ''}
            </p>
          )}
        </div>
      </a>
    </article>
  );
}
