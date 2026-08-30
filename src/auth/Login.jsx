import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Share2, Lock, User, ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from './AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('Please enter your username and password.')
      return
    }
    setError('')
    setSubmitting(true)
    setTimeout(() => {
      login(username)
      navigate(from, { replace: true })
    }, 450)
  }

  const continueAsGuest = () => {
    login('Guest')
    navigate(from, { replace: true })
  }

  return (
    <div className="app-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-electric-500/10 blur-[120px]" />

      <div className="relative w-full max-w-[420px] animate-scale-in">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500 via-cyan-400 to-violet-500 shadow-glow">
            <Share2 className="h-6 w-6 text-navy-950" strokeWidth={2.4} />
          </div>
          <h1 className="text-[22px] font-extrabold tracking-tight text-white">
            Growth <span className="text-gradient">Intelligence</span> Framework
          </h1>
          <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-slate-500">
            A public-data-driven framework for growing underperforming YouTube channels in a multi-channel media
            organization — 4 research components.
          </p>
        </div>

        <div className="glass rounded-2xl p-7 shadow-glow">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-white">Sign in</h2>
            <span className="pill confidence-medium">Beta Access</span>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <Field icon={User} label="Username" value={username} onChange={setUsername} placeholder="e.g. demo" />
            <Field
              icon={Lock}
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
            />

            {error && <p className="text-[12px] font-medium text-amber-300">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 to-violet-500 px-4 py-3 text-[13.5px] font-bold text-navy-950 shadow-glow transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? (
                'Signing in…'
              ) : (
                <>
                  Sign In <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[10.5px] uppercase tracking-wider text-slate-600">
            <div className="h-px flex-1 bg-white/10" />
            or
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={continueAsGuest}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[13px] font-semibold text-slate-300 transition hover:border-electric-500/40 hover:text-white"
          >
            <Sparkles className="h-4 w-4 text-electric-400" />
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ icon: Icon, label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="kpi-label mb-1.5 block">{label}</span>
      <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 transition focus-within:border-electric-500/50">
        <Icon className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-[13.5px] text-slate-200 outline-none placeholder:text-slate-600"
          autoComplete="off"
        />
      </div>
    </label>
  )
}
