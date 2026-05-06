'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const router   = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    email:        '',
    password:     '',
    confirmPass:  '',
    username:     '',
    displayName:  '',
  })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key: string, value: string) =>
    setForm(prev => ({ ...prev, [key]: value }))

  const validate = () => {
    if (!form.email || !form.password || !form.username) {
      return 'Email, şifre ve kullanıcı adı zorunlu.'
    }
    if (form.password.length < 6) {
      return 'Şifre en az 6 karakter olmalı.'
    }
    if (form.password !== form.confirmPass) {
      return 'Şifreler eşleşmiyor.'
    }
    if (!/^[a-zA-Z0-9_]+$/.test(form.username)) {
      return 'Kullanıcı adı sadece harf, rakam ve _ içerebilir.'
    }
    if (form.username.length < 3 || form.username.length > 24) {
      return 'Kullanıcı adı 3-24 karakter arasında olmalı.'
    }
    return null
  }

  const handleRegister = async () => {
    setError('')
    const validationError = validate()
    if (validationError) { setError(validationError); return }

    setLoading(true)

    // Kullanıcı adı müsait mi?
    const { data: existing } = await supabase
      .from('profiles')
      .select('id')
      .eq('username', form.username.toLowerCase())
      .single()

    if (existing) {
      setError('Bu kullanıcı adı zaten alınmış.')
      setLoading(false)
      return
    }

    // Kayıt ol
    const { error } = await supabase.auth.signUp({
      email:    form.email,
      password: form.password,
      options: {
        data: {
          username:     form.username.toLowerCase(),
          display_name: form.displayName || form.username,
        },
      },
    })

    if (error) {
      setError(
        error.message.includes('already registered')
          ? 'Bu email zaten kayıtlı.'
          : error.message
      )
      setLoading(false)
      return
    }

    // Başarılı → direkt giriş yaptır
    router.push('/')
    router.refresh()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleRegister()
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">

        {/* Başlık */}
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-white">NCDL</Link>
          <p className="text-zinc-400 mt-2 text-sm">Hesap oluştur</p>
        </div>

        {/* Form kutusu */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">

          {/* Kullanıcı adı */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Kullanıcı Adı
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">@</span>
              <input
                type="text"
                placeholder="kullanici_adi"
                value={form.username}
                onChange={e => set('username', e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={24}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-7 pr-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors text-sm"
              />
            </div>
            <p className="text-xs text-zinc-600 mt-1">Harf, rakam ve _ — değiştirilemez</p>
          </div>

          {/* Görünen ad */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Görünen Ad <span className="text-zinc-500">(opsiyonel)</span>
            </label>
            <input
              type="text"
              placeholder="Profilinde görünecek isim"
              value={form.displayName}
              onChange={e => set('displayName', e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={32}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Email
            </label>
            <input
              type="email"
              placeholder="ornek@gmail.com"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors text-sm"
            />
          </div>

          {/* Şifre */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Şifre
            </label>
            <input
              type="password"
              placeholder="En az 6 karakter"
              value={form.password}
              onChange={e => set('password', e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors text-sm"
            />
          </div>

          {/* Şifre tekrar */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Şifre Tekrar
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.confirmPass}
              onChange={e => set('confirmPass', e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors text-sm"
            />
          </div>

          {error && (
            <div className="bg-red-950 border border-red-800 rounded-lg px-4 py-2.5 text-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm">
            {loading ? 'Hesap oluşturuluyor...' : 'Kayıt Ol'}
          </button>
        </div>

        {/* Alt link */}
        <p className="text-center text-zinc-500 text-sm mt-4">
          Zaten hesabın var mı?{' '}
          <Link href="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
            Giriş yap
          </Link>
        </p>
      </div>
    </main>
  )
}
