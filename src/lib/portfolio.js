import { supabase } from './supabase'

export async function loadUserPortfolio(userId) {
  if (!supabase || !userId) return null
  const { data, error } = await supabase.from('portfolios').select('id, slug, data, is_published, updated_at').eq('user_id', userId).order('updated_at', { ascending: false }).limit(1).maybeSingle()
  if (error) throw error
  return data ? { ...data.data, slug: data.slug, is_published: data.is_published, remoteId: data.id } : null
}

export async function saveUserPortfolio(userId, portfolio) {
  if (!supabase || !userId) return null
  const payload = { ...portfolio }
  delete payload.remoteId
  const { data: existing, error: lookupError } = await supabase.from('portfolios').select('id').eq('user_id', userId).limit(1).maybeSingle()
  if (lookupError) throw lookupError
  const record = { user_id: userId, slug: portfolio.slug, data: payload, is_published: Boolean(portfolio.is_published) }
  const response = existing
    ? await supabase.from('portfolios').update(record).eq('id', existing.id).select('id, slug, is_published, updated_at').single()
    : await supabase.from('portfolios').insert(record).select('id, slug, is_published, updated_at').single()
  if (response.error) throw response.error
  return response.data
}

export async function loadPublishedPortfolio(slug) {
  if (!supabase || !slug) return null
  const { data, error } = await supabase.from('portfolios').select('slug, data, is_published').eq('slug', slug).eq('is_published', true).maybeSingle()
  if (error) throw error
  return data ? { ...data.data, slug: data.slug, is_published: data.is_published } : null
}
