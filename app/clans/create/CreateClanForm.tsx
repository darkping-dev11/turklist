'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function CreateClanForm({ userId }: { userId: string }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', tag: '', description: '' })
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleCreate = async () => {
    setError('')
    if (!form.name || !form.tag) { setError('İsim ve tag zorunlu.'); return }
    if (form.tag.length > 8) { setError('Tag en fazla 8 karakter olabilir.'); return }

    setLoading(true)

    const { data: existing } = await supabase
      .from('clans').select('id').eq('tag', form.tag.toUpperCase()).single()

    if (existing) { setError('Bu tag zaten alınmış.'); setLoading(false); return }

    const { data: clan, error: err } = await supabase
      .from('clans')
      .insert({ name: form.name, tag: form.tag.toUpperCase(), description: form.description, owner_id: userId, points: 0 })
      .select().single()

    if (err) { setError(err.message); setLoading(false); return }

    await supabase.from('clan_members').insert({ clan_id: clan.id, user_id: userId, role: 'owner' })

    router.push(`/clans/${clan.id}`)
    router.refresh()
  }

  return (
    <main className="max-w-lg mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-white mb-2"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}>
        Create Clan
      </h1>
      <p className="text-zinc-400 text-sm mb-8">Bir clan oluştur ve arkadaşlarını davet et.</p>

      <div className="rounded-2xl border border-zinc-800/60 p-6 space-y-5"
        style={{ background: 'rgba(255,255,255,0.02)' }}>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">Clan Tag</label>
          <input type="text" placeholder="NCDL" value={form.tag}
            onChange={e => set('tag', e.target.value.toUpperCase())}
            maxLength={8}
            className="w-full bg-zinc-800/60 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/60 transition-colors text-sm font-mono tracking-wider" />
          <p className="text-xs text-zinc-600 mt-1">Max 8 karakter. Büyük harf önerilir.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">Clan İsmi</label>
          <input type="text" placeholder="Nine Circles Legends" value={form.name}
            onChange={e => set('name', e.target.value)}
            maxLength={40}
            className="w-full bg-zinc-800/60 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/60 transition-colors text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Açıklama <span className="text-zinc-600">(opsiyonel)</span>
          </label>
          <textarea placeholder="Clan hakkında kısa bir açıklama..." value={form.description}
            onChange={e => set('description', e.target.value)}
            rows={3} maxLength={200}
            className="w-full bg-zinc-800/60 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/60 transition-colors text-sm resize-none" />
        </div>

        {error && (
          <div className="bg-red-950/50 border border-red-800/50 rounded-xl px-4 py-3 text-red-300 text-sm">
            {error}
          </div>
        )}

        <button onClick={handleCreate} disabled={loading}
          className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-50 disabled:scale-100"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
          {loading ? 'Oluşturuluyor...' : 'Create Clan'}
        </button>
      </div>
    </main>
  )
}