import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ListPage() {
  const supabase = await createClient()
  const { data: demons } = await supabase
    .from('demons')
    .select('*')
    .order('position', { ascending: true })

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">The List</h1>
        <p className="text-zinc-400 mt-1">Nine Circles demon sıralaması</p>
      </div>

      {!demons || demons.length === 0 ? (
        <div className="text-center py-20 text-zinc-500">
          Henüz demon eklenmemiş.
        </div>
      ) : (
        <div className="space-y-2">
          {demons.map((demon) => (
            <Link key={demon.id} href={`/list/${demon.id}`}
              className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 transition-colors group">
              <span className="text-zinc-500 font-mono w-10 text-right text-sm shrink-0">
                #{demon.position}
              </span>
              {demon.thumbnail_url ? (
                <img src={demon.thumbnail_url} alt={demon.name}
                  className="w-20 h-11 object-cover rounded shrink-0" />
              ) : (
                <div className="w-20 h-11 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-zinc-600 text-xs">
                  No img
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
                  {demon.name}
                </h3>
                <p className="text-sm text-zinc-400 truncate">
                  Publisher: {demon.publisher} · Verifier: {demon.verifier}
                </p>
              </div>
              <span className="text-yellow-400 font-mono text-sm shrink-0">
                {Number(demon.points).toFixed(1)} pts
              </span>
              <a href={demon.video_url} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs bg-red-700 hover:bg-red-600 text-white px-3 py-1.5 rounded shrink-0">
                Video
              </a>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
