import { Demon } from '@/types'
import Link from 'next/link'

export default function DemonCard({ demon }: { demon: Demon }) {
  return (
    <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-600 transition-colors">
      <span className="text-zinc-500 font-mono w-8 text-right text-sm">#{demon.position}</span>
      {demon.thumbnail_url && (
        <img src={demon.thumbnail_url} alt={demon.name}
          className="w-16 h-9 object-cover rounded" />
      )}
      <div className="flex-1">
        <h3 className="font-semibold text-white">{demon.name}</h3>
        <p className="text-sm text-zinc-400">
          Publisher: {demon.publisher} · Verifier: {demon.verifier}
        </p>
      </div>
      <div className="text-right">
        <span className="text-yellow-400 font-mono text-sm">{demon.points.toFixed(1)} pts</span>
      </div>
      <a href={demon.video_url} target="_blank" rel="noopener noreferrer"
        className="text-xs bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded">
        Video
      </a>
    </div>
  )
}
