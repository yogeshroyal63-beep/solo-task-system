import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { HUNTER_CLASSES } from '../utils/constants'
import SystemButton from '../components/ui/SystemButton'
import ParticleField from '../components/ui/ParticleField'

function StatBar({ label, value, max = 100, color = '#6366f1' }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-mono text-slate-500">
        <span className="tracking-wider uppercase">{label}</span>
        <span style={{ color }}>{value}</span>
      </div>
      <div className="h-1 bg-black/60 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: color, boxShadow: `0 0 6px ${color}` }} />
      </div>
    </div>
  )
}

function ClassCard({ cls, selected, hovered, onSelect, onHover }) {
  const isActive = selected === cls.id
  const isHov = hovered === cls.id

  return (
    <div
      onClick={() => onSelect(cls.id)}
      onMouseEnter={() => onHover(cls.id)}
      onMouseLeave={() => onHover(null)}
      className="relative cursor-pointer transition-all duration-400 rounded-sm overflow-hidden"
      style={{
        border: `1px solid ${isActive ? cls.color : isHov ? cls.color + '60' : 'rgba(99,102,241,0.15)'}`,
        background: isActive
          ? `linear-gradient(135deg, ${cls.color}15, ${cls.color}08)`
          : isHov ? `linear-gradient(135deg, ${cls.color}08, transparent)` : 'rgba(8,12,26,0.8)',
        boxShadow: isActive ? `0 0 40px ${cls.glowColor}, inset 0 0 30px ${cls.color}08` : 'none',
        transform: isActive ? 'scale(1.02)' : isHov ? 'scale(1.01)' : 'scale(1)',
      }}
    >
      {/* Corner marks */}
      <span className="absolute top-0 left-0 w-3 h-3" style={{ borderTop: `2px solid ${cls.color}80`, borderLeft: `2px solid ${cls.color}80` }} />
      <span className="absolute bottom-0 right-0 w-3 h-3" style={{ borderBottom: `2px solid ${cls.color}80`, borderRight: `2px solid ${cls.color}80` }} />

      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="text-2xl mb-1">{cls.icon}</div>
            <div className="font-display text-xl tracking-widest" style={{ color: cls.color, textShadow: `0 0 15px ${cls.color}` }}>
              {cls.name}
            </div>
            <div className="font-mono text-xs text-slate-600 tracking-wider mt-0.5">{cls.title}</div>
          </div>
          {isActive && (
            <div className="w-5 h-5 rounded-full flex items-center justify-center border"
              style={{ borderColor: cls.color, background: cls.color + '30', color: cls.color }}>
              ✓
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 font-system leading-relaxed">{cls.description}</p>

        {/* Stats */}
        <div className="space-y-2">
          <StatBar label="Power" value={cls.stats.power} color={cls.color} />
          <StatBar label="Defense" value={cls.stats.defense} color={cls.color} />
          <StatBar label="Speed" value={cls.stats.speed} color={cls.color} />
        </div>

        {/* Multipliers */}
        <div className="flex gap-3 pt-1">
          <div className="flex-1 text-center border rounded-sm py-1.5"
            style={{ borderColor: '#4ade8030', background: '#4ade8010' }}>
            <div className="text-xs text-green-400 font-mono">XP BOOST</div>
            <div className="text-sm font-display text-green-300">{cls.stats.xpBoost > 0 ? '+' : ''}{cls.stats.xpBoost}%</div>
          </div>
          <div className="flex-1 text-center border rounded-sm py-1.5"
            style={{ borderColor: '#ef444430', background: '#ef444410' }}>
            <div className="text-xs text-red-400 font-mono">PENALTY</div>
            <div className="text-sm font-display text-red-300">{cls.stats.penalty}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailPanel({ cls }) {
  if (!cls) return (
    <div className="h-full flex items-center justify-center text-slate-700 font-mono text-sm tracking-widest">
      [ SELECT A CLASS TO VIEW DETAILS ]
    </div>
  )
  return (
    <div className="p-8 space-y-6 h-full animate-fade-in">
      <div className="text-center space-y-2 pb-6 border-b" style={{ borderColor: cls.color + '20' }}>
        <div className="text-5xl">{cls.icon}</div>
        <div className="font-display text-4xl tracking-[0.2em]" style={{ color: cls.color, textShadow: `0 0 30px ${cls.color}` }}>
          {cls.name}
        </div>
        <div className="font-mono text-xs text-slate-500 tracking-[0.3em]">{cls.title}</div>
      </div>

      <p className="font-mono text-xs text-slate-500 italic leading-relaxed text-center">"{cls.lore}"</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="font-mono text-xs tracking-widest text-green-400 uppercase border-b border-green-500/20 pb-1">Advantages</div>
          {cls.pros.map((p, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-green-300/80">
              <span className="text-green-500 mt-0.5 shrink-0">◆</span>
              <span className="font-system leading-relaxed">{p}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs tracking-widest text-red-400 uppercase border-b border-red-500/20 pb-1">Weaknesses</div>
          {cls.cons.map((c, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-red-300/80">
              <span className="text-red-500 mt-0.5 shrink-0">◆</span>
              <span className="font-system leading-relaxed">{c}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-indigo-500/10 space-y-3">
        <div className="font-mono text-xs tracking-widest text-indigo-400">FULL STATS</div>
        <div className="space-y-2">
          <StatBar label="Power"   value={cls.stats.power}   color={cls.color} />
          <StatBar label="Defense" value={cls.stats.defense} color={cls.color} />
          <StatBar label="Speed"   value={cls.stats.speed}   color={cls.color} />
        </div>
      </div>
    </div>
  )
}

function StatBar({ label, value, color }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-mono text-slate-600 w-16 tracking-wider">{label}</span>
      <div className="flex-1 h-1.5 bg-black/60 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color, boxShadow: `0 0 6px ${color}`, transition: 'width 0.7s ease' }} />
      </div>
      <span className="text-xs font-mono w-8 text-right" style={{ color }}>{value}</span>
    </div>
  )
}

export default function ClassSelectPage({ onComplete }) {
  const { selectClass } = useAuth()
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered]   = useState(null)
  const [loading, setLoading]   = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const selectedClass = HUNTER_CLASSES.find(c => c.id === (hovered || selected))

  const handleConfirm = async () => {
    if (!selected || loading) return
    setLoading(true)
    try {
      await selectClass(selected)
      setConfirmed(true)
      setTimeout(onComplete, 1800)
    } catch {
      setLoading(false)
    }
  }

  if (confirmed) {
    const cls = HUNTER_CLASSES.find(c => c.id === selected)
    return (
      <div className="fixed inset-0 bg-void flex items-center justify-center z-50">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="text-6xl mb-6">{cls.icon}</div>
          <div className="font-display text-5xl tracking-[0.3em]" style={{ color: cls.color, textShadow: `0 0 60px ${cls.color}` }}>
            AWAKENING COMPLETE
          </div>
          <div className="font-mono text-sm text-slate-400 tracking-widest">{cls.name} — {cls.title}</div>
          <div className="font-mono text-xs text-slate-600 tracking-wider mt-6">Entering the System...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-void flex flex-col z-40 scanlines overflow-hidden">
      <ParticleField count={50} color="#6366f1" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="text-center pt-8 pb-6 border-b border-indigo-500/10 shrink-0">
          <div className="font-mono text-xs tracking-[0.5em] text-indigo-500 uppercase mb-2">[ Awakening Protocol ]</div>
          <div className="font-display text-4xl tracking-[0.3em] text-white glow-text">CHOOSE YOUR CLASS</div>
          <p className="font-system text-sm text-slate-500 mt-2 tracking-wider">
            This choice is permanent. The System does not offer second chances.
          </p>
        </div>

        {/* Main area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Class grid */}
          <div className="w-1/2 xl:w-3/5 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {HUNTER_CLASSES.map(cls => (
                <ClassCard key={cls.id} cls={cls} selected={selected} hovered={hovered}
                  onSelect={setSelected} onHover={setHovered} />
              ))}
            </div>
          </div>

          {/* Detail panel */}
          <div className="w-1/2 xl:w-2/5 border-l border-indigo-500/10 overflow-y-auto">
            <DetailPanel cls={selectedClass} />
          </div>
        </div>

        {/* Confirm bar */}
        <div className="shrink-0 border-t border-indigo-500/10 p-5 flex items-center justify-between bg-black/40 backdrop-blur-sm">
          <div className="font-mono text-xs text-slate-600 tracking-widest">
            {selected
              ? `SELECTED: ${HUNTER_CLASSES.find(c => c.id === selected)?.name.toUpperCase()}`
              : '[ NO CLASS SELECTED ]'}
          </div>
          <SystemButton onClick={handleConfirm} disabled={!selected || loading} variant="gold" className="px-10 py-3 text-base">
            {loading ? '[ AWAKENING... ]' : '[ CONFIRM AWAKENING ]'}
          </SystemButton>
        </div>
      </div>
    </div>
  )
}
