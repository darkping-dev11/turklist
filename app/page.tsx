import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()

  const { count: demonCount } = await supabase
    .from('demons').select('*', { count: 'exact', head: true })
  const { count: recordCount } = await supabase
    .from('records').select('*', { count: 'exact', head: true }).eq('status', 'approved')
  const { count: playerCount } = await supabase
    .from('profiles').select('*', { count: 'exact', head: true }).gt('points', 0)
  const { count: clanCount } = await supabase
    .from('clans').select('*', { count: 'exact', head: true })

  const stats = [
    { label: 'Ranked Demons', value: demonCount ?? 0 },
    { label: 'Records',       value: recordCount ?? 0 },
    { label: 'Players',       value: playerCount ?? 0 },
    { label: 'Clans',         value: clanCount ?? 0   },
  ]

  const features = [
    {
      title: 'Compete',
      desc: 'Beat Nine Circles demons, submit records, and climb the global leaderboard.',
      iconColor: 'text-purple-400',
      bgColor: 'rgba(124,58,237,0.08)',
      borderHover: 'hover:border-purple-500/30',
      gradientFrom: 'rgba(124,58,237,0.12)',
    },
    {
      title: 'Join Clans',
      desc: 'Create or join a clan, compete in clan wars, and dominate the rankings together.',
      iconColor: 'text-blue-400',
      bgColor: 'rgba(37,99,235,0.08)',
      borderHover: 'hover:border-blue-500/30',
      gradientFrom: 'rgba(37,99,235,0.12)',
    },
    {
      title: 'Track Stats',
      desc: 'Detailed player profiles, country leaderboards, and full submission history.',
      iconColor: 'text-emerald-400',
      bgColor: 'rgba(16,185,129,0.08)',
      borderHover: 'hover:border-emerald-500/30',
      gradientFrom: 'rgba(16,185,129,0.12)',
    },
  ]

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Arka plan dekor */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-purple-500/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-purple-500/8" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full border border-purple-500/10" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/4 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 pt-28 pb-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            The Definitive Ranking
          </div>

          {/* Başlık */}
          <h1
            className="text-6xl md:text-8xl font-bold text-white mb-6 leading-none"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '-0.01em' }}
          >
            Nine Circles
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Demonlist
            </span>
          </h1>

          <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            The community-driven ranking of every Nine Circles demon.
            Track records, compete on leaderboards, and join clans.
          </p>

          {/* Butonlar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/submit"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
            >
              Submit Record
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link
              href="/list"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-zinc-300 hover:text-white font-semibold text-base border border-zinc-700 hover:border-zinc-500 bg-white/5 hover:bg-white/8 transition-all duration-200"
            >
              View The List
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="relative rounded-2xl border border-zinc-800/60 p-6 text-center overflow-hidden group hover:border-purple-500/30 transition-colors duration-300"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div
                className="relative text-4xl font-bold text-white mb-1"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                {value.toLocaleString()}
              </div>
              <div className="relative text-sm text-zinc-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map(({ title, desc, iconColor, bgColor, borderHover, gradientFrom }) => (
            <div
              key={title}
              className={`relative rounded-2xl border border-zinc-800/60 p-6 overflow-hidden group ${borderHover} transition-all duration-300`}
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, ${gradientFrom}, transparent)` }}
              />
              <div
                className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconColor}`}
                style={{ background: bgColor }}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {title === 'Compete' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z" />
                  )}
                  {title === 'Join Clans' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  )}
                  {title === 'Track Stats' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  )}
                </svg>
              </div>
              <h3
                className="relative text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                {title}
              </h3>
              <p className="relative text-zinc-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}