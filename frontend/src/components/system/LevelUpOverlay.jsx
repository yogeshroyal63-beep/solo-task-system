import { useEffect, useState } from 'react'
import RankBadge from '../ui/RankBadge'

export default function LevelUpOverlay({ level, rank, onDismiss }) {
  const [phase, setPhase] = useState('flash') // flash | reveal | done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'), 400)
    const t2 = setTimeout(() => setPhase('done'), 3500)
    const t3 = setTimeout(onDismiss, 4000)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [onDismiss])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: phase === 'flash'
          ? 'rgba(99,102,241,0.6)'
          : 'rgba(4,5,15,0.97)',
        transition: 'background 0.5s ease',
      }}
      onClick={onDismiss}
    >
      {/* Radial burst */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 60%)',
            animation: 'glowPulse 1.5s ease-in-out infinite',
          }}
        />
      </div>

      {/* Rotating rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[300, 450, 600].map((size, i) => (
          <div key={i} className="absolute rounded-full border border-indigo-500/20"
            style={{
              width: size, height: size,
              animation: `${i % 2 === 0 ? 'rotateSlow' : 'rotateReverse'} ${10 + i * 4}s linear infinite`,
            }}
          />
        ))}
      </div>

      {phase !== 'flash' && (
        <div className="relative z-10 text-center space-y-6 animate-slide-up">
          <div className="font-mono text-xs tracking-[0.8em] text-indigo-400 uppercase animate-pulse">
            [ System Notification ]
          </div>

          <div className="space-y-2">
            <div className="font-display text-7xl md:text-9xl tracking-[0.1em] text-white"
              style={{ textShadow: '0 0 80px rgba(99,102,241,0.8), 0 0 160px rgba(99,102,241,0.4)' }}>
              LEVEL UP
            </div>
            <div className="font-display text-3xl tracking-[0.4em] text-indigo-300">
              LEVEL {level}
            </div>
          </div>

          <div className="flex justify-center">
            <RankBadge rank={rank} size="xl" />
          </div>

          <p className="font-system text-slate-500 text-sm tracking-widest">
            The System acknowledges your growth, Hunter.
          </p>

          <p className="font-mono text-xs text-slate-700 animate-pulse mt-8">
            [ TAP TO CONTINUE ]
          </p>
        </div>
      )}
    </div>
  )
}
