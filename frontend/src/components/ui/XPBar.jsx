import { xpForLevel } from '../../utils/constants'

export default function XPBar({ xp, level, compact = false }) {
  const required = xpForLevel(level)
  const pct = Math.min((xp / required) * 100, 100)

  if (compact) return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono text-indigo-400">EXP</span>
        <span className="text-xs font-mono text-slate-400">{xp.toLocaleString()} / {required.toLocaleString()}</span>
      </div>
      <div className="h-1.5 bg-black/60 rounded-full border border-indigo-500/20 overflow-hidden">
        <div className="xp-bar-fill h-full rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">Experience</span>
        <span className="text-xs font-mono text-slate-400">{xp.toLocaleString()} / {required.toLocaleString()} XP</span>
      </div>
      <div className="h-2 bg-black/60 rounded-full border border-indigo-500/20 overflow-hidden relative">
        <div className="xp-bar-fill h-full rounded-full relative" style={{ width: `${pct}%` }}>
          <span className="absolute right-0 top-0 h-full w-3 bg-white/30 blur-sm" />
        </div>
      </div>
      <div className="flex justify-between">
        <span className="text-xs text-slate-600">LEVEL {level}</span>
        <span className="text-xs text-indigo-500">{pct.toFixed(1)}%</span>
      </div>
    </div>
  )
}
