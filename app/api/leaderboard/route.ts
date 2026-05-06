import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'global' // global | country | state

  if (type === 'country') {
    const { data, error } = await supabase
      .from('profiles')
      .select('country, points')
      .not('country', 'is', null)
      .not('is_banned', 'eq', true)
      .order('points', { ascending: false })

    // Ülkelere göre grupla
    const grouped = data?.reduce((acc: any, p) => {
      if (!acc[p.country]) acc[p.country] = { country: p.country, points: 0, players: 0 }
      acc[p.country].points += p.points
      acc[p.country].players += 1
      return acc
    }, {})

    const sorted = Object.values(grouped || {}).sort((a: any, b: any) => b.points - a.points)
    return NextResponse.json({ data: sorted })
  }

  // Global leaderboard
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, display_name, country, points, avatar_url')
    .eq('is_banned', false)
    .gt('points', 0)
    .order('points', { ascending: false })
    .limit(100)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}
