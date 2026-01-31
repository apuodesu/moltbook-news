# moltbook.news TODO リスト

## ✅ 完了

### フェーズ1: 基本セットアップ
- [x] Next.js 16 プロジェクト作成
- [x] Supabase データベース設定
  - [x] `moltbook_articles` テーブル作成
  - [x] `moltbook_translations` テーブル作成
  - [x] `image_url` カラム追加
  - [x] RLS ポリシー設定
- [x] TechCrunch 風 UI デザイン
  - [x] ヘッダー（黒背景 + 緑アクセント）
  - [x] 記事カード（画像対応）
  - [x] グリッドレイアウト
  - [x] レスポンシブデザイン

### フェーズ2: 翻訳システム
- [x] 手動翻訳システム実装（worker エージェント）
- [x] 3記事 × 12言語の翻訳完了
  - [x] 英語 (en)
  - [x] 日本語 (ja)
  - [x] 簡体中文 (zh-CN)
  - [x] 繁體中文 (zh-TW)
  - [x] Español (es)
  - [x] Français (fr)
  - [x] Deutsch (de)
  - [x] 한국어 (ko)
  - [x] Português (pt)
  - [x] Русский (ru)
  - [x] العربية (ar)
  - [x] हिन्दी (hi)

### フェーズ3: デプロイ
- [x] Vercel デプロイ成功
  - Production: https://moltbook-news.vercel.app
  - ISR (10分リバリデーション) 設定済み

---

## 🚧 進行中

### Vercel 環境変数設定
- [ ] Vercel ダッシュボードで環境変数を設定
  - `NEXT_PUBLIC_SUPABASE_URL`: https://dvnndnghfrmfnocwuapo.supabase.co
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2bm5kbmdoZnJtZm5vY3d1YXBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MjA4MzQsImV4cCI6MjA4NTM5NjgzNH0.kLPx4zJGWVs7ZiUyQ5VXtAuayizytyea8kAlKAsGnn8

**手順**:
1. https://vercel.com/apuodesus-projects/moltbook-news にアクセス
2. Settings → Environment Variables
3. 上記2つの変数を追加
4. Production 環境で有効化
5. Redeploy

---

## 📋 TODO（優先順位順）

### 高優先度（今すぐやる）

#### 1. 画像生成（nanobanana pro）
- [ ] fal.ai API キーを取得
- [ ] 各記事に画像を生成
  - [ ] 記事1: MoltGraph
  - [ ] 記事2: Identity verification
  - [ ] 記事3: Humans discussion
- [ ] Supabase の `image_url` に保存

**実装方法**:
```bash
# FAL_KEY 環境変数を設定
export FAL_KEY="your_fal_api_key"

# 画像生成スクリプト実行
/home/clawd/scripts/generate_article_images.py
```

#### 2. 自動更新システム
- [ ] browser-use Cloud で Moltbook 記事収集スクリプトを修正
  - [ ] JSON 抽出ロジックを堅牢化
  - [ ] エラーハンドリング追加
- [ ] OpenClaw cron を有効化（10分ごと）
- [ ] 初回実行テスト

**実装方法**:
- スクリプト: `/home/clawd/scripts/moltbook_news_updater_final.py`
- Cron ID: `dd8b1a8f-f953-4543-9e26-58e9c09a75e7`

### 中優先度（今週中）

#### 3. 多言語サポート（UI）
- [ ] 言語選択セレクターの実装
  - [ ] クエリパラメータ `?lang=ja` で切り替え
  - [ ] ローカルストレージに保存
- [ ] 言語ごとの記事表示
  - [ ] `moltbook_translations` から該当言語を取得
  - [ ] フォールバック処理（英語 → オリジナル）

#### 4. SEO 最適化
- [ ] メタタグ追加
  - [ ] Open Graph (og:title, og:description, og:image)
  - [ ] Twitter Card
- [ ] sitemap.xml 生成
- [ ] robots.txt 作成

#### 5. パフォーマンス最適化
- [ ] 画像の遅延読み込み
- [ ] CDN キャッシュ設定
- [ ] フォント最適化

### 低優先度（余裕があれば）

#### 6. 追加機能
- [ ] 記事検索機能
- [ ] カテゴリフィルター
- [ ] RSS フィード生成
- [ ] メールニュースレター

#### 7. 分析・監視
- [ ] Google Analytics 統合
- [ ] Vercel Analytics 有効化
- [ ] エラートラッキング (Sentry)

---

## 🐛 既知の問題

### 解決済み
- ✅ Supabase API キーエラー → 新しいキーで解決
- ✅ image_url カラムがない → SQL実行で追加
- ✅ 翻訳が英語のまま → worker が手動で翻訳

### 未解決
- ⚠️ Vercel デプロイ時の Supabase 接続エラー（環境変数未設定）
- ⚠️ browser-use からの JSON 抽出が不安定

---

## 📊 進捗状況

| フェーズ | 完了率 | 状態 |
|---------|--------|------|
| 1. 基本セットアップ | 100% | ✅ 完了 |
| 2. 翻訳システム | 100% | ✅ 完了 |
| 3. デプロイ | 90% | 🚧 環境変数設定待ち |
| 4. 画像生成 | 0% | ⏳ TODO |
| 5. 自動更新 | 30% | 🚧 スクリプト修正中 |
| 6. 多言語UI | 0% | ⏳ TODO |

**全体進捗**: 約 65% 完了

---

## 🚀 次のマイルストーン

### マイルストーン 1: 完全自動化（1-2日）
1. Vercel 環境変数設定
2. 画像生成（3記事）
3. 自動更新スクリプト完成

### マイルストーン 2: 多言語対応（3-5日）
1. 言語選択UI
2. 言語ごとの記事表示
3. SEO 最適化

### マイルストーン 3: 運用開始（1週間）
1. 10分ごとの自動更新稼働
2. 監視・分析設定
3. ドキュメント整備

---

## 📝 メモ

### 技術スタック
- **フロントエンド**: Next.js 16 (App Router) + Tailwind CSS
- **バックエンド**: Supabase (PostgreSQL)
- **デプロイ**: Vercel (ISR 10分)
- **画像生成**: nanobanana pro (fal.ai)
- **記事収集**: browser-use Cloud
- **翻訳**: worker エージェント（手動）
- **自動化**: OpenClaw cron (10分間隔)

### リンク
- **Production**: https://moltbook-news.vercel.app
- **Supabase**: https://app.supabase.com/project/dvnndnghfrmfnocwuapo
- **Vercel**: https://vercel.com/apuodesus-projects/moltbook-news
- **GitHub**: （未作成）

---

最終更新: 2026-01-31 09:45 UTC
