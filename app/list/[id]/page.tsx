import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function DemonDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = await createClient()

  const { data: demon } = await supabase
    .from('demons')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!demon) notFound()

  const { data: records } = await supabase
    .from('records')
    .select('*, profiles(username, display_name, country)')
    .eq('demon_id', demon.id)
    .eq('status', 'approved')
    .order('submitted_at', { ascending: true })

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      {/* Demon başlık */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-6">
          {demon.thumbnail_url && (
            <img src={demon.thumbnail_url} alt={demon.name}
              className="w-40 h-24 object-cover rounded-lg shrink-0" />
          )}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-zinc-500 text-sm font-mono">#{demon.position}</span>
              <h1 className="text-2xl font-bold">{demon.name}</h1>
            </div>
            <div className="text-zinc-400 text-sm space-y-1 mb-4">
              <p>Publisher: <span className="text-white">{demon.publisher}</span></p>
              <p>Verifier: <span className="text-white">{demon.verifier}</span></p>
              <p>Points: <span className="text-yellow-400 font-mono">{Number(demon.points).toFixed(1)}</span></p>
            </div>
            <a href={demon.video_url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              YouTube'da İzle
            </a>
          </div>
        </div>
      </div>

      {/* Kayıtlar */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Completions ({records?.length ?? 0})
        </h2>
        {!records || records.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 bg-zinc-900 rounded-xl border border-zinc-800">
            Henüz completion yok.
          </div>
        ) : (
          <div className="space-y-2">
            {records.map((record, i) => (
              <div key={record.id}
                className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                <span className="text-zinc-500 font-mono w-6 text-sm">{i + 1}</span>
                <div className="flex-1">
                  <span className="font-medium text-white">
                    {record.profiles?.display_name || record.profiles?.username}
                  </span>
                  {record.profiles?.country && (
                    <span className="text-zinc-500 text-sm ml-2">
                      {record.profiles.country}
                    </span>
                  )}
                </div>
                {record.percentage < 100 && (
                  <span className="text-zinc-400 text-sm">{record.percentage}%</span>
                )}
                <a href={record.video_url} target="_blank" rel="noopener noreferrer"
                  className="text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1 rounded transition-colors">
                  Video
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
