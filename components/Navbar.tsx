'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect, useRef } from 'react'
import { type Profile, type UserRole, ROLE_LABEL, ROLE_COLOR, hasRole } from '@/types'

const NAV_LINKS = [
  { href: '/list',            label: 'The List' },
  { href: '/stats',           label: 'Leaderboard' },
  { href: '/stats/countries', label: 'Countries' },
  { href: '/clans',           label: 'Clans' },
  { href: '/submit',          label: 'Submit' },
  { href: '/guidelines',      label: 'Guidelines' },
]

const MANAGE_LINKS: { href: string; label: string; minRole: UserRole }[] = [
  { href: '/admin/records',    label: 'Records',      minRole: 'list_helper'    },
  { href: '/admin/levels/add', label: 'Level Ekle',   minRole: 'list_moderator' },
  { href: '/admin/users',      label: 'Kullanıcılar', minRole: 'list_moderator' },
  { href: '/admin/staff',      label: 'Staff Yönet',  minRole: 'list_leader'    },
]

const ROLE_BADGE: Record<UserRole, string> = {
  player:          '',
  list_helper:     'bg-emerald-900/40 text-emerald-400 border border-emerald-800/50',
  list_moderator:  'bg-blue-900/40 text-blue-400 border border-blue-800/50',
  list_leader:     'bg-yellow-900/40 text-yellow-400 border border-yellow-800/50',
}

export default function Navbar() {
  const pathname  = usePathname()
  const router    = useRouter()
  const supabase  = createClient()

  const [profile,     setProfile]     = useState<Profile | null>(null)
  const [loading,     setLoading]     = useState(true)
  const [manageOpen,  setManageOpen]  = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [scrolled,    setScrolled]    = useState(false)

  const manageRef  = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
      setLoading(false)
    }
    load()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(load)
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!manageRef.current?.contains(e.target as Node))  setManageOpen(false)
      if (!profileRef.current?.contains(e.target as Node)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    setProfile(null)
    setProfileOpen(false)
    router.push('/')
    router.refresh()
  }

  const isStaff = profile && hasRole(profile.role, 'list_helper')
  const visibleManageLinks = profile
    ? MANAGE_LINKS.filter(l => hasRole(profile.role, l.minRole))
    : []
  const initial = profile ? (profile.display_name || profile.username)[0].toUpperCase() : ''

  return (
    <>
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0f]/95 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/20'
          : 'bg-[#0a0a0f]/80 backdrop-blur-sm border-b border-zinc-800/40'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center h-16 gap-3">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 mr-3 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white group-hover:shadow-lg group-hover:shadow-purple-500/25 transition-shadow">
              NC
            </div>
            <span className="font-bold text-white hidden sm:block"
              style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.2rem', letterSpacing: '0.08em' }}>
              NCDL
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5 flex-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === href
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}>
                {label}
              </Link>
            ))}
          </div>

          {/* Sağ taraf */}
          <div className="ml-auto flex items-center gap-2">

            {loading && <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse" />}

            {/* Giriş yapılmamış */}
            {!loading && !profile && (
              <div className="flex items-center gap-2">
                <Link href="/login"
                  className="text-sm text-zinc-400 hover:text-white px-3.5 py-2 rounded-lg hover:bg-white/5 transition-all duration-200 font-medium">
                  Giriş Yap
                </Link>
                <Link href="/register"
                  className="text-sm font-semibold text-white px-4 py-2 rounded-lg transition-all duration-200"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
                  Kayıt Ol
                </Link>
              </div>
            )}

            {/* Giriş yapılmış */}
            {!loading && profile && (
              <>
                {/* Manage butonu */}
                {isStaff && (
                  <div className="relative hidden md:block" ref={manageRef}>
                    <button
                      onClick={() => setManageOpen(v => !v)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                        manageOpen
                          ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30'
                          : 'text-yellow-400/70 hover:text-yellow-400 hover:bg-yellow-500/10 border-yellow-500/20 hover:border-yellow-500/30'
                      }`}>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                      Manage
                      <svg className={`w-3 h-3 transition-transform duration-200 ${manageOpen ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {manageOpen && (
                      <div className="absolute top-full right-0 mt-2 w-52 rounded-xl border border-zinc-700/60 py-1.5 shadow-2xl shadow-black/40"
                        style={{ background: '#111118' }}>
                        <div className="px-3 py-1.5 mb-1">
                          <span className="text-xs text-zinc-600 uppercase tracking-wider font-medium">Staff Panel</span>
                        </div>
                        {visibleManageLinks.map(link => (
                          <Link key={link.href} href={link.href}
                            onClick={() => setManageOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors mx-1 rounded-lg">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Profil butonu */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(v => !v)}
                    className={`flex items-center gap-2.5 px-2 py-1.5 rounded-xl transition-all duration-200 border ${
                      profileOpen
                        ? 'bg-white/8 border-zinc-600/60'
                        : 'hover:bg-white/5 border-transparent hover:border-zinc-700/60'
                    }`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
                      {initial}
                    </div>
                    <div className="hidden sm:block text-left">
                      <div className="text-sm font-medium text-white leading-tight">
                        {profile.display_name || profile.username}
                      </div>
                      {profile.role !== 'player' && (
                        <div className={`text-xs leading-tight px-1.5 py-0.5 rounded inline-block mt-0.5 ${ROLE_BADGE[profile.role]}`}
                          style={{ fontSize: '10px' }}>
                          {ROLE_LABEL[profile.role]}
                        </div>
                      )}
                    </div>
                    <svg className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {profileOpen && (
                    <div className="absolute top-full right-0 mt-2 w-52 rounded-xl border border-zinc-700/60 py-1.5 shadow-2xl shadow-black/40"
                      style={{ background: '#111118' }}>
                      <div className="px-3 py-2.5 border-b border-zinc-800/60 mb-1">
                        <div className="font-semibold text-white text-sm truncate">
                          {profile.display_name || profile.username}
                        </div>
                        <div className="text-xs text-zinc-500 mt-0.5">@{profile.username}</div>
                        {profile.role !== 'player' && (
                          <span className={`text-xs px-1.5 py-0.5 rounded inline-block mt-1.5 ${ROLE_BADGE[profile.role]}`}
                            style={{ fontSize: '10px' }}>
                            {ROLE_LABEL[profile.role]}
                          </span>
                        )}
                      </div>

                      <Link href={`/profile/${profile.username}`}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors mx-1 rounded-lg">
                        <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profilim
                      </Link>
                      <Link href="/settings"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors mx-1 rounded-lg">
                        <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Ayarlar
                      </Link>

                      {isStaff && visibleManageLinks.length > 0 && (
                        <>
                          <div className="border-t border-zinc-800/60 my-1 mx-3" />
                          {visibleManageLinks.map(link => (
                            <Link key={link.href} href={link.href}
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 text-sm text-yellow-400/80 hover:text-yellow-400 hover:bg-yellow-500/5 transition-colors mx-1 rounded-lg">
                              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                              {link.label}
                            </Link>
                          ))}
                        </>
                      )}

                      <div className="border-t border-zinc-800/60 my-1 mx-3" />
                      <button onClick={logout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400/80 hover:text-red-400 hover:bg-red-500/5 transition-colors mx-1 rounded-lg" style={{ width: 'calc(100% - 8px)' }}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Çıkış Yap
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Hamburger */}
            <button className="md:hidden p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(v => !v)}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menü */}
        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-800/60 px-4 py-3 space-y-1"
            style={{ background: '#0d0d14' }}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === href
                    ? 'bg-purple-600/20 text-purple-300'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}>
                {label}
              </Link>
            ))}
            {isStaff && visibleManageLinks.length > 0 && (
              <>
                <div className="border-t border-zinc-800/40 pt-2 mt-2">
                  <p className="text-xs text-zinc-600 px-3 pb-1 uppercase tracking-wider">Staff</p>
                  {visibleManageLinks.map(link => (
                    <Link key={link.href} href={link.href}
                      className="block px-3 py-2.5 rounded-lg text-sm text-yellow-400/80 hover:text-yellow-400 hover:bg-yellow-500/5 transition-colors">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  )
}