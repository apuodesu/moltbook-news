import type { Article } from '../lib/supabase'

export default function ArticleCard({ article }: { article: Article }) {
  const getBadge = (points: number) => {
    if (points > 50000) return { text: '🔥 超特大スクープ', color: 'bg-red-500' }
    if (points > 10000) return { text: '📈 バズり中', color: 'bg-orange-500' }
    if (points > 1000) return { text: '🎭 話題沸騰', color: 'bg-yellow-500' }
    return { text: '📰 注目', color: 'bg-blue-500' }
  }

  const badge = getBadge(article.points)

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-3 ${badge.color}`}>
          {badge.text}
        </span>
        
        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {article.title}
        </h2>
        
        <p className="text-sm text-blue-600 font-semibold mb-2">
          by {article.author}
        </p>
        
        {article.content && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {article.content}
          </p>
        )}
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>⬆️ {article.points.toLocaleString()}</span>
          <span>💬 {article.comments}</span>
        </div>
        
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-4 inline-block bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
        >
          続きを読む →
        </a>
      </div>
    </article>
  )
}
