import { useEffect, useState } from 'react'
import RankBadge from '../ui/RankBadge'
import HunterAvatar from '../hunter/HunterAvatar'

export default function WelcomeOverlay({ user, isReturning, onDismiss }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    const t = setTimeout(onDismiss, 3000)
    return () => clearTimeout(t)
  }, [onDismiss])

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-void/95 backdrop-blur-sm"
      onClick={onDismiss}
    >
      <div className={`text-center space-y-5 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="font-mono text-xs tracking-[0.8em] text-indigo-400 animate-pulse uppercase">
          [ System Recognition ]
        </div>

        <div className="flex justify-center">
          <HunterAvatar hunterClass={user?.hunterClass} rank={user?.rank || 'E'} size="xl" />
        </div>

        <div className="space-y-2">
          <div className="font-display text-5xl tracking-[0.2em] text-white"
            style={{ textShadow: '0 0 40px rgba(99,102,241,0.6)' }}>
            {isReturning ? 'WELCOME BACK' : 'WELCOME'}
          </div>
          <div className="font-display text-2xl tracking-widest text-indigo-300">
            HUNTER {user?.username?.toUpperCase()}
          </div>
        </div>

        <div className="flex justify-center">
          <RankBadge rank={user?.rank || 'E'} size="lg" />
        </div>

        <p className="font-mono text-xs text-slate-600 tracking-wider">
          {isReturning
            ? '"The System has been tracking your absence."'
            : '"Your legend begins now."'}
        </p>
      </div>
    </div>
  )
}
