import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CreateClanForm from './CreateClanForm'

export default async function CreateClanPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles').select('*').eq('id', user.id).single()

  if (profile?.is_banned) redirect('/')

  return <CreateClanForm userId={user.id} />
}