import { createClient } from '@/lib/supabase/server'

export default async function CountryStatsPage() {
  const supabase = await createClient()
  const { data: players } = await supabase
    .from('profiles')
    .select('country, points')
    .eq('is_banned', false)
    .not('country', 'is', null)
    .gt('points', 0)

  // Ülkelere göre grupla
  const countryMap: Record<string, { points: number; players: number }> = {}
  players?.forEach(({ country, points }) => {
    if (!country) return
    if (!countryMap[country]) countryMap[country] = { points: 0, players: 0 }
    countryMap[country].points += Number(points)
    countryMap[country].players += 1
  })

  const countries = Object.entries(countryMap)
    .map(([country, data]) => ({ country, ...data }))
    .sort((a, b) => b.points - a.points)

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Country Leaderboard</h1>
      <p className="text-zinc-400 mb-8">Ülkelere göre toplam puan</p>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
              <th className="text-left px-4 py-3 w-12">#</th>
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-left px-4 py-3">Players</th>
              <th className="text-right px-4 py-3">Total Points</th>
            </tr>
          </thead>
          <tbody>
            {countries.map((c, i) => (
              <tr key={c.country} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                <td className="px-4 py-3 text-zinc-500 font-mono text-sm">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{c.country}</td>
                <td className="px-4 py-3 text-zinc-400 text-sm">{c.players}</td>
                <td className="px-4 py-3 text-right text-yellow-400 font-mono text-sm">
                  {c.points.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {countries.length === 0 && (
          <div className="text-center py-12 text-zinc-500">Veri yok.</div>
        )}
      </div>
    </main>
  )
}
