import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dvnndnghfrmfnocwuapo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2bm5kbmdoZnJtZm5vY3d1YXBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MjA4MzQsImV4cCI6MjA4NTM5NjgzNH0.kLPx4zJGWVs7ZiUyQ5VXtAuayizytyea8kAlKAsGnn8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Article = {
  id: string
  post_id: string
  title: string
  content: string | null
  author: string
  points: number
  comments: number
  url: string
  image_url: string | null
  fetched_at: string
  created_at: string
}

export type Translation = {
  id: string
  article_id: string
  lang: string
  title: string
  content: string | null
  created_at: string
}
