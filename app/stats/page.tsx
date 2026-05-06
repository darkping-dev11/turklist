import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function StatsPage() {
  const supabase = await createClient()
  const { data: players } = await supabase
    .from('profiles')
    .select('id, username, display_name, country, points, avatar_url')
    .eq('is_banned', false)
    .gt('points', 0)
    .order('points', { ascending: false })
    .limit(100)

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-zinc-400 mt-1">Global player rankings</p>
        </div>
        <Link href="/stats/countries"
          className="text-sm bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors">
          Country Rankings →
        </Link>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
              <th className="text-left px-4 py-3 w-12">#</th>
              <th className="text-left px-4 py-3">Player</th>
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-right px-4 py-3">Points</th>
            </tr>
          </thead>
          <tbody>
            {players?.map((player, i) => (
              <tr key={player.id}
                className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                <td className="px-4 py-3 text-zinc-500 font-mono text-sm">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/profile/${player.username}`}
                    className="font-medium text-white hover:text-blue-400 transition-colors">
                    {player.display_name || player.username}
                  </Link>
                </td>
                <td className="px-4 py-3 text-zinc-400 text-sm">
                  {player.country || '—'}
                </td>
                <td className="px-4 py-3 text-right text-yellow-400 font-mono text-sm">
                  {Number(player.points).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {(!players || players.length === 0) && (
          <div className="text-center py-12 text-zinc-500">
            Henüz kayıt yok.
          </div>
        )}
      </div>
    </main>
  )
}
