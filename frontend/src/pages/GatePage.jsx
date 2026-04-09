import { useState, useEffect } from 'react'
import ParticleField from '../components/ui/ParticleField'

export default function GatePage({ onEnter }) {
  const [visible, setVisible] = useState(false)
  const [pulse, setPulse]     = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    const interval = setInterval(() => setPulse(p => !p), 2000)
    return () => clearInterval(interval)
  }, [])

  const handleEnter = () => {
    setVisible(false)
    setTimeout(onEnter, 600)
  }

  return (
    <div className="fixed inset-0 bg-void flex items-center justify-center z-40 scanlines overflow-hidden">
      <ParticleField count={80} color="#6366f1" />

      {/* Outer magic circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full border border-indigo-500/10 rotate-slow" />
        <div className="absolute w-[550px] h-[550px] rounded-full border border-violet-500/10 rotate-reverse" />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-indigo-400/8 rotate-slow" />

        {/* Radial glow */}
        <div className="absolute w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)' }}
        />
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 text-center space-y-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Gate icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-2 border-indigo-500/40 flex items-center justify-center"
              style={{ boxShadow: '0 0 60px rgba(99,102,241,0.3), inset 0 0 40px rgba(99,102,241,0.1)' }}>
              <div className="w-16 h-16 rounded-full border border-violet-500/30 flex items-center justify-center animate-pulse-slow">
                <span className="text-4xl" style={{ filter: 'drop-shadow(0 0 15px rgba(99,102,241,0.8))' }}>⬡</span>
              </div>
            </div>
            {/* Orbiting dots */}
            {[0, 90, 180, 270].map((deg) => (
              <div key={deg} className="absolute w-2 h-2 rounded-full bg-indigo-400"
                style={{
                  top: '50%', left: '50%',
                  transform: `rotate(${deg}deg) translateX(52px) translateY(-50%)`,
                  boxShadow: '0 0 6px rgba(99,102,241,0.8)',
                  animation: `rotateSlow 4s linear infinite`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Main text */}
        <div className="space-y-4">
          <p className="font-mono text-xs tracking-[0.5em] text-indigo-400/60 uppercase">
            Dimensional Gate — Status: ACTIVE
          </p>
          <h1 className="font-display text-5xl md:text-7xl tracking-[0.2em] text-white"
            style={{ textShadow: '0 0 60px rgba(99,102,241,0.6), 0 0 120px rgba(99,102,241,0.2)' }}>
            ARE YOU READY
          </h1>
          <h2 className="font-display text-3xl md:text-5xl tracking-[0.3em] text-indigo-300"
            style={{ textShadow: '0 0 30px rgba(99,102,241,0.5)' }}>
            TO ENTER THE SYSTEM?
          </h2>
          <p className="font-system text-slate-500 text-sm tracking-widest max-w-md mx-auto">
            Only those who prove their worth may step through the gate.<br />
            The System watches. The System judges. The System never forgets.
          </p>
        </div>

        {/* Enter button */}
        <div className="flex justify-center">
          <button
            onClick={handleEnter}
            className="relative group px-12 py-4 font-display text-xl tracking-[0.3em] text-white transition-all duration-500"
            style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
              border: '1px solid rgba(99,102,241,0.5)',
              boxShadow: pulse
                ? '0 0 60px rgba(99,102,241,0.4), inset 0 0 30px rgba(99,102,241,0.1)'
                : '0 0 20px rgba(99,102,241,0.2)',
              transition: 'box-shadow 2s ease',
            }}
          >
            <span className="relative z-10">ENTER THE GATE</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))' }}
            />
            {/* Scan effect on hover */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-full h-px bg-indigo-400/30 -translate-y-full group-hover:translate-y-full transition-transform duration-1000" />
            </div>
          </button>
        </div>

        {/* Bottom hint */}
        <p className="font-mono text-xs text-slate-700 tracking-widest animate-pulse-slow">
          [ DIMENSIONAL COMPRESSION IN PROGRESS ]
        </p>
      </div>
    </div>
  )
}
