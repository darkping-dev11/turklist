'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { Demon } from '@/types'

export default function SubmitForm({ demons, userId }: { demons: Demon[], userId: string }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [form, setForm] = useState({
    demon_id: '',
    demon_name: '',
    video_url: '',
    raw_footage_url: '',
    pointercrate_url: '',
    clicks_audible: false,
    enjoyment: '',
    worst_fall: '',
    additional_comments: '',
  })
  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }))

  const selectedDemon = demons.find(d => d.id === form.demon_id)

  const filteredDemons = demons.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 8)

  const selectDemon = (demon: Demon) => {
    set('demon_id', demon.id)
    set('demon_name', demon.name)
    setSearch(demon.name)
    setShowDropdown(false)
  }

  const handleSubmit = async () => {
    setError('')
    if (!form.demon_id) { setError('Bir demon seçmelisin.'); return }
    if (!form.video_url) { setError('Video URL zorunlu.'); return }
    if (!form.video_url.includes('youtube.com') && !form.video_url.includes('youtu.be')) {
      setError('Video URL bir YouTube linki olmalı.'); return
    }
    setLoading(true)
    const { error: err } = await supabase.from('records').insert({
      demon_id: form.demon_id,
      user_id: userId,
      video_url: form.video_url,
      raw_footage_url: form.raw_footage_url || null,
      pointercrate_url: form.pointercrate_url || null,
      clicks_audible: form.clicks_audible,
      enjoyment: form.enjoyment ? parseInt(form.enjoyment) : null,
      worst_fall: form.worst_fall ? parseInt(form.worst_fall) : null,
      additional_comments: form.additional_comments || null,
      percentage: 100,
      status: 'pending',
    })
    if (err) {
      setError(err.message.includes('unique') ? 'Bu demon için zaten bekleyen veya onaylı bir kaydın var.' : err.message)
      setLoading(false)
      return
    }
    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
            <svg className="w-10 h-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Record Submitted!
          </h2>
          <p className="text-zinc-400 mb-2">Kaydın başarıyla gönderildi.</p>
          <p className="text-zinc-500 text-sm mb-8">
            Moderatörler inceleyip onaylayacak. Onaylanınca profilinde görünecek.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setSuccess(false); setForm({ demon_id: '', demon_name: '', video_url: '', raw_footage_url: '', pointercrate_url: '', clicks_audible: false, enjoyment: '', worst_fall: '', additional_comments: '' }); setSearch('') }}
              className="px-6 py-2.5 rounded-xl text-white text-sm font-semibold"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
              Yeni Kayıt Gönder
            </button>
            <button onClick={() => router.push('/list')}
              className="px-6 py-2.5 rounded-xl text-zinc-300 text-sm font-semibold border border-zinc-700 hover:border-zinc-500 transition-colors">
              The List'e Dön
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      {/* Başlık */}
      <div className="flex items-center gap-3 mb-1">
        <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Submit a Record
        </h1>
      </div>
      <p className="text-zinc-500 text-sm mb-8 ml-9">Fill out the form below to submit your completion.</p>

      <div className="space-y-4">

        {/* Submission Requirements */}
        <div className="rounded-xl border border-blue-900/40 p-5"
          style={{ background: 'rgba(30,41,80,0.5)' }}>
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-sm font-bold text-white">Submission Requirements</h2>
          </div>
          <div className="space-y-2 mb-4">
            <p className="text-xs text-zinc-300">
              <span className="text-white font-semibold">Easy — Insane Demons:</span>{' '}
              <span className="text-zinc-400">Basic footage (No clicks or raw footage needed).</span>
            </p>
            <p className="text-xs text-zinc-300">
              <span className="text-white font-semibold">Low Extreme Demons:</span>{' '}
              <span className="text-zinc-400">Requires </span>
              <span className="text-blue-400 font-semibold">Clicks</span>
              <span className="text-zinc-400"> OR </span>
              <span className="text-blue-400 font-semibold">Raw Footage</span>
              <span className="text-zinc-400">.</span>
            </p>
            <p className="text-xs text-zinc-300">
              <span className="text-white font-semibold">Mid-Top Extreme Demons:</span>{' '}
              <span className="text-zinc-400">Requires </span>
              <span className="text-blue-400 font-semibold">Clicks</span>
              <span className="text-zinc-400"> AND </span>
              <span className="text-blue-400 font-semibold">Raw Footage</span>
              <span className="text-zinc-400"> (ALWAYS).</span>
            </p>
          </div>
          <div className="space-y-1.5 pt-3 border-t border-blue-900/30">
            {[
              { ok: true,  text: 'Click counters are allowed.' },
              { ok: true,  text: 'Raw footage can be uploaded anywhere (YouTube, Google Drive, etc.).' },
              { ok: false, text: 'Mobile: Completions require taps/touches to be visible.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                {item.ok ? (
                  <svg className="w-3.5 h-3.5 text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 text-zinc-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                )}
                <span className="text-xs text-zinc-400">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Level seç */}
        <div className="rounded-xl border border-zinc-800/60 p-5"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <label className="text-sm font-semibold text-white">Level</label>
          </div>

          {/* Arama */}
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search levels..."
              value={search}
              onChange={e => { setSearch(e.target.value); setShowDropdown(true); if (!e.target.value) { set('demon_id', ''); set('demon_name', '') } }}
              onFocus={() => setShowDropdown(true)}
              className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-sm"
            />
            {showDropdown && search && filteredDemons.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 rounded-xl border border-zinc-700/60 overflow-hidden shadow-2xl z-20"
                style={{ background: '#111118' }}>
                {filteredDemons.map(d => (
                  <button key={d.id} onClick={() => selectDemon(d)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors border-b border-zinc-800/40 last:border-0">
                    <span className="text-zinc-500 font-mono text-xs w-8">#{d.position}</span>
                    <span className="text-white text-sm flex-1">{d.name}</span>
                    <span className="text-purple-400 text-xs font-mono">{Number(d.points).toFixed(1)} pts</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Seçili demon */}
          <div className="bg-zinc-800/60 border border-zinc-700/40 rounded-xl px-4 py-2.5 text-sm"
            style={{ color: selectedDemon ? '#fff' : '#52525b' }}>
            {selectedDemon ? (
              <span className="flex items-center gap-2">
                <span className="text-purple-400 font-mono text-xs">#{selectedDemon.position}</span>
                <span>{selectedDemon.name}</span>
                <span className="text-zinc-500 text-xs ml-auto">{Number(selectedDemon.points).toFixed(1)} pts</span>
              </span>
            ) : '----------'}
          </div>
        </div>

        {/* URL'ler */}
        <div className="rounded-xl border border-zinc-800/60 p-5"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
                <label className="text-xs font-semibold text-zinc-300">
                  Video URL <span className="text-red-400">*</span>
                </label>
              </div>
              <input type="url" placeholder="https://youtu.be/..."
                value={form.video_url} onChange={e => set('video_url', e.target.value)}
                className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-xs" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <label className="text-xs font-semibold text-zinc-300">Raw Footage</label>
              </div>
              <input type="url" placeholder="https://..."
                value={form.raw_footage_url} onChange={e => set('raw_footage_url', e.target.value)}
                className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-xs" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <label className="text-xs font-semibold text-zinc-300">Pointercrate Link</label>
              </div>
              <input type="url" placeholder="https://pointercrate.com/..."
                value={form.pointercrate_url} onChange={e => set('pointercrate_url', e.target.value)}
                className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-xs" />
            </div>
          </div>
        </div>

        {/* Clicks Toggle */}
        <div className="rounded-xl border border-zinc-800/60 p-5"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 18.364a9 9 0 000-12.728M8.464 8.464a5 5 0 000 7.072" />
            </svg>
            <label className="text-sm font-semibold text-white">Clicks/Inputs Audible</label>
          </div>
          <button
            onClick={() => set('clicks_audible', !form.clicks_audible)}
            className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all w-full text-left"
            style={{
              background: form.clicks_audible ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.02)',
              borderColor: form.clicks_audible ? 'rgba(124,58,237,0.4)' : 'rgba(63,63,70,0.6)',
            }}>
            {/* Toggle switch */}
            <div className="relative w-12 h-6 rounded-full transition-colors shrink-0"
              style={{ background: form.clicks_audible ? '#7c3aed' : '#3f3f46' }}>
              <div className="absolute top-1 w-4 h-4 bg-white rounded-full transition-all"
                style={{ left: form.clicks_audible ? '28px' : '4px' }} />
            </div>
            <span className="text-sm text-zinc-300">
              {form.clicks_audible ? 'Clicks/inputs are audible' : 'Clicks/inputs are not audible'}
            </span>
          </button>
        </div>

        {/* Enjoyment + Worst Fall */}
        <div className="rounded-xl border border-zinc-800/60 p-5"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <label className="text-xs font-semibold text-zinc-300">Enjoyment (0-100)</label>
              </div>
              <input type="number" min={0} max={100} placeholder="0-100"
                value={form.enjoyment} onChange={e => set('enjoyment', e.target.value)}
                className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-sm" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <label className="text-xs font-semibold text-zinc-300">Worst Fail (%)</label>
              </div>
              <input type="number" min={0} max={100} placeholder="0-100"
                value={form.worst_fall} onChange={e => set('worst_fall', e.target.value)}
                className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-sm" />
            </div>
          </div>
        </div>

        {/* Additional Comments */}
        <div className="rounded-xl border border-zinc-800/60 p-5"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <label className="text-sm font-semibold text-white">Additional Comments</label>
          </div>
          <textarea placeholder="Any extra notes..."
            value={form.additional_comments} onChange={e => set('additional_comments', e.target.value)}
            rows={4} maxLength={500}
            className="w-full bg-zinc-800/80 border border-zinc-700/60 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 transition-colors text-sm resize-none" />
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-800/40 rounded-xl px-4 py-3 text-red-300 text-sm">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            {error}
          </div>
        )}

        {/* Submit butonu */}
        <button onClick={handleSubmit} disabled={loading}
          className="w-full py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}>
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Gönderiliyor...
            </span>
          ) : 'Send Submission'}
        </button>
      </div>
    </main>
  )
}