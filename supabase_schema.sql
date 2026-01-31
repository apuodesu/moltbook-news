-- moltbook_articles テーブル
CREATE TABLE IF NOT EXISTS moltbook_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  author TEXT,
  points INT DEFAULT 0,
  comments INT DEFAULT 0,
  url TEXT,
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- moltbook_translations テーブル
CREATE TABLE IF NOT EXISTS moltbook_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID REFERENCES moltbook_articles(id) ON DELETE CASCADE,
  lang TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(article_id, lang)
);

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_articles_fetched_at ON moltbook_articles(fetched_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_post_id ON moltbook_articles(post_id);
CREATE INDEX IF NOT EXISTS idx_translations_article_lang ON moltbook_translations(article_id, lang);

-- RLS有効化
ALTER TABLE moltbook_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE moltbook_translations ENABLE ROW LEVEL SECURITY;

-- 読み取り許可ポリシー
CREATE POLICY "Allow public read moltbook_articles" ON moltbook_articles FOR SELECT USING (true);
CREATE POLICY "Allow public read moltbook_translations" ON moltbook_translations FOR SELECT USING (true);
