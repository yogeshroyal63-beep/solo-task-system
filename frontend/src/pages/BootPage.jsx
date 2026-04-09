import { useEffect, useState } from 'react'

const BOOT_LINES = [
  { text: 'INITIALIZING HUNTER MANAGEMENT SYSTEM...', delay: 0 },
  { text: 'SCANNING FOR MAGICAL ENERGY SIGNATURES...', delay: 400 },
  { text: 'AWAKENING PROTOCOL v7.3.1 LOADED', delay: 800 },
  { text: 'DIMENSIONAL GATE INTERFACE: ONLINE', delay: 1200 },
  { text: 'QUEST REGISTRY: CONNECTED', delay: 1600 },
  { text: 'PUNISHMENT ENGINE: ACTIVE', delay: 2000 },
  { text: 'AI SYSTEM ANALYST: STANDBY', delay: 2400 },
  { text: '> ALL SYSTEMS NOMINAL', delay: 2800 },
]

export default function BootPage({ onComplete }) {
  const [lines, setLines]         = useState([])
  const [progress, setProgress]   = useState(0)
  const [phase, setPhase]         = useState('boot') // boot | ready

  useEffect(() => {
    BOOT_LINES.forEach(({ text, delay }) => {
      setTimeout(() => {
        setLines(prev => [...prev, text])
        setProgress(prev => prev + Math.floor(100 / BOOT_LINES.length))
      }, delay)
    })

    setTimeout(() => {
      setProgress(100)
      setPhase('ready')
    }, 3200)

    setTimeout(() => {
      onComplete()
    }, 4200)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-void flex flex-col items-center justify-center z-50 scanlines">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      {/* Magic circle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] opacity-5 rotate-slow"
          style={{ background: 'conic-gradient(from 0deg, transparent 0deg, rgba(99,102,241,0.5) 30deg, transparent 60deg)', borderRadius: '50%' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl px-8 space-y-8">
        {/* Logo */}
        <div className="text-center space-y-2 animate-fade-in">
          <div className="font-display text-6xl tracking-[0.3em] text-white" style={{ textShadow: '0 0 40px rgba(99,102,241,0.8)' }}>
            SOLO SYSTEM
          </div>
          <div className="font-mono text-xs tracking-[0.5em] text-indigo-400 uppercase">
            Hunter Task Protocol — v7.3.1
          </div>
        </div>

        {/* Terminal */}
        <div className="bg-black/80 border border-indigo-500/20 rounded-sm p-6 space-y-2 min-h-[200px]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-indigo-500/10">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="font-mono text-xs text-slate-600 ml-2">system.boot</span>
          </div>
          {lines.map((line, i) => (
            <div key={i} className="font-mono text-xs text-indigo-300 animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
              <span className="text-indigo-600 mr-2">{'>'}</span>{line}
            </div>
          ))}
          {phase === 'ready' && (
            <div className="font-mono text-xs text-green-400 flex items-center gap-1 mt-2">
              <span className="text-green-600">{'>'}</span>
              <span>SYSTEM READY</span>
              <span className="cursor-blink">█</span>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs text-slate-600">
            <span>LOADING</span>
            <span>{Math.min(progress, 100)}%</span>
          </div>
          <div className="h-px bg-indigo-500/10 relative overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%`, boxShadow: '0 0 10px rgba(99,102,241,0.8)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
