import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ClansPage() {
  const supabase = await createClient()

  const { data: clans } = await supabase
    .from('clans')
    .select('*, clan_members(count)')
    .order('points', { ascending: false })

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      {/* Başlık */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-1"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Clans
          </h1>
          <p className="text-zinc-400 text-sm">
            All registered clans ranked by combined points.
          </p>
        </div>
        <Link href="/clans/create"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
          + Create Clan
        </Link>
      </div>

      {/* Tablo */}
      <div className="rounded-2xl border border-zinc-800/60 overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.02)' }}>
        {/* Header */}
        <div className="grid grid-cols-12 px-4 py-3 border-b border-zinc-800/60 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
          <div className="col-span-1">Rank</div>
          <div className="col-span-5">Clan</div>
          <div className="col-span-2 text-center">Members</div>
          <div className="col-span-2 text-center">Completions</div>
          <div className="col-span-2 text-right">Total Points</div>
        </div>

        {!clans || clans.length === 0 ? (
          <div className="text-center py-20 text-zinc-600">
            Henüz clan yok.
          </div>
        ) : (
          clans.map((clan, i) => (
            <Link key={clan.id} href={`/clans/${clan.id}`}
              className="grid grid-cols-12 px-4 py-4 border-b border-zinc-800/30 hover:bg-white/3 transition-colors items-center group">
              {/* Rank */}
              <div className="col-span-1">
                <span className="text-zinc-500 font-mono text-sm">
                  {i === 0 ? (
                    <span className="text-yellow-400 font-bold">#1</span>
                  ) : i === 1 ? (
                    <span className="text-zinc-300 font-bold">#2</span>
                  ) : i === 2 ? (
                    <span className="text-amber-600 font-bold">#3</span>
                  ) : (
                    `#${i + 1}`
                  )}
                </span>
              </div>

              {/* Clan ismi */}
              <div className="col-span-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #7c3aed55, #2563eb55)', border: '1px solid rgba(124,58,237,0.3)' }}>
                  {clan.tag?.slice(0, 2) || clan.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-purple-300 transition-colors text-sm">
                    [{clan.tag}] {clan.name}
                  </div>
                  {clan.description && (
                    <div className="text-xs text-zinc-500 truncate max-w-xs mt-0.5">
                      {clan.description}
                    </div>
                  )}
                </div>
              </div>

              {/* Members */}
              <div className="col-span-2 text-center">
                <span className="text-zinc-300 text-sm">
                  {clan.clan_members?.[0]?.count ?? 0}
                  <span className="text-zinc-600"> / 15</span>
                </span>
              </div>

              {/* Completions — şimdilik 0 */}
              <div className="col-span-2 text-center text-zinc-400 text-sm">
                0
              </div>

              {/* Points */}
              <div className="col-span-2 text-right">
                <span className="text-purple-400 font-mono text-sm font-semibold">
                  {Number(clan.points).toFixed(2)}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </main>
  )
}