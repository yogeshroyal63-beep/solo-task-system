import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import SystemPanel from '../components/ui/SystemPanel'
import SystemInput from '../components/ui/SystemInput'
import SystemButton from '../components/ui/SystemButton'
import ParticleField from '../components/ui/ParticleField'

export default function AuthPage({ onSuccess }) {
  const { login, register } = useAuth()
  const [mode, setMode]     = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '', confirmPassword: '' })
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        if (!form.email || !form.password) { setError('All fields required'); setLoading(false); return }
        await login(form.email, form.password)
        onSuccess('returning')
      } else {
        if (!form.fullName || !form.username || !form.email || !form.password) { setError('All fields required'); setLoading(false); return }
        if (form.password !== form.confirmPassword) { setError('Passwords do not match'); setLoading(false); return }
        if (form.password.length < 6) { setError('Password must be at least 6 characters'); setLoading(false); return }
        await register({ fullName: form.fullName, username: form.username, email: form.email, password: form.password })
        onSuccess('new')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'System error. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-void flex items-center justify-center z-40 scanlines">
      <ParticleField count={40} color="#6366f1" />

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.8) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 animate-slide-up">
        <SystemPanel className="p-8 space-y-7">
          {/* Header */}
          <div className="text-center space-y-2 pb-4 border-b border-indigo-500/10">
            <div className="font-display text-3xl tracking-[0.3em] text-white glow-text">
              {mode === 'login' ? 'SYSTEM RECOGNITION' : 'HUNTER REGISTRATION'}
            </div>
            <p className="font-mono text-xs text-indigo-400/60 tracking-widest">
              {mode === 'login' ? 'Identify yourself, Hunter' : 'Prove your existence to the System'}
            </p>
          </div>

          {/* Mode tabs */}
          <div className="flex gap-0 border border-indigo-500/20 rounded-sm overflow-hidden">
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError('') }}
                className={`flex-1 py-2.5 text-xs font-mono tracking-[0.2em] uppercase transition-all duration-200
                  ${mode === m ? 'bg-indigo-600/30 text-indigo-200 border-r-indigo-500/20' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
                {m === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="border border-red-500/30 bg-red-500/10 rounded-sm px-4 py-2.5 text-xs font-mono text-red-400 tracking-wider">
              ⚠ {error}
            </div>
          )}

          {/* Form fields */}
          <div className="space-y-4">
            {mode === 'register' && (
              <>
                <SystemInput label="Full Name" value={form.fullName} onChange={set('fullName')} placeholder="Your real name" />
                <SystemInput label="Hunter Nickname" value={form.username} onChange={set('username')} placeholder="Your callsign in the system" />
              </>
            )}
            <SystemInput label="Email" type="email" value={form.email} onChange={set('email')} placeholder="hunter@system.net" />
            <SystemInput label="Password" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" />
            {mode === 'register' && (
              <SystemInput label="Confirm Password" type="password" value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="••••••••" />
            )}
          </div>

          {/* Submit */}
          <SystemButton onClick={handleSubmit} disabled={loading} className="w-full py-3 text-base">
            {loading ? '[ PROCESSING... ]' : mode === 'login' ? '[ ENTER THE SYSTEM ]' : '[ BEGIN AWAKENING ]'}
          </SystemButton>

          {/* System lore text */}
          <p className="text-center font-mono text-xs text-slate-700 tracking-wider">
            {mode === 'login'
              ? '"The System remembers all hunters."'
              : '"Every legend begins with a single registration."'}
          </p>
        </SystemPanel>
      </div>
    </div>
  )
}
