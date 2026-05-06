import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import SubmitForm from './SubmitForm'

export default async function SubmitPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles').select('*').eq('id', user.id).single()

  if (profile?.is_banned) redirect('/')

  const { data: demons } = await supabase
    .from('demons')
    .select('id, name, position, points')
    .order('position', { ascending: true })

  return <SubmitForm demons={demons || []} userId={user.id} />
}