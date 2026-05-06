import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status') || 'approved'
  const demon_id = searchParams.get('demon_id')
  const user_id = searchParams.get('user_id')

  let query = supabase
    .from('records')
    .select(`*, demons(name, position), profiles(username, display_name, country)`)
    .eq('status', status)
    .order('submitted_at', { ascending: false })

  if (demon_id) query = query.eq('demon_id', demon_id)
  if (user_id) query = query.eq('user_id', user_id)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  // Aynı demon'a zaten approved kayıt var mı?
  const { data: existing } = await supabase
    .from('records')
    .select('id')
    .eq('demon_id', body.demon_id)
    .eq('user_id', user.id)
    .eq('status', 'approved')
    .single()

  if (existing) return NextResponse.json({ error: 'Already have an approved record' }, { status: 400 })

  const { data, error } = await supabase
    .from('records')
    .insert({ ...body, user_id: user.id, status: 'pending' })
    .select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data }, { status: 201 })
}
