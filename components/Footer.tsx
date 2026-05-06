import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 mt-20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                NC
              </div>
              <span className="font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.1rem', letterSpacing: '0.05em' }}>
                NCDL
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              The definitive ranking of Nine Circles demons.
            </p>
          </div>

          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-3 uppercase tracking-wider">Lists</h4>
            <ul className="space-y-2">
              {[
                { href: '/list', label: 'The List' },
                { href: '/stats', label: 'Leaderboard' },
                { href: '/stats/countries', label: 'Country' },
                { href: '/packs', label: 'Packs' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-3 uppercase tracking-wider">Features</h4>
            <ul className="space-y-2">
              {[
                { href: '/clans', label: 'Clans' },
                { href: '/submit', label: 'Submit Record' },
                { href: '/staff', label: 'Staff' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-3 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About' },
                { href: 'https://discord.gg/', label: 'Discord' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">© 2026 Nine Circles Demonlist</p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-zinc-600 text-xs ml-1">Community driven</span>
          </div>
        </div>
      </div>
    </footer>
  )
}