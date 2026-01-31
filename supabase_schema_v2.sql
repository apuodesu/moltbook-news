-- image_url カラムを追加
ALTER TABLE moltbook_articles
ADD COLUMN IF NOT EXISTS image_url TEXT;

-- インデックス追加（パフォーマンス向上）
CREATE INDEX IF NOT EXISTS idx_articles_image_url ON moltbook_articles(image_url) WHERE image_url IS NOT NULL;
