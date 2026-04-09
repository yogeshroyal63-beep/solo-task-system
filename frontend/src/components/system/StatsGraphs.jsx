import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-black/90 border border-indigo-500/30 rounded-sm px-3 py-2 text-xs font-mono">
      <p className="text-indigo-400 tracking-wider">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  )
}

export function ConsistencyGraph({ data }) {
  return (
    <ResponsiveContainer width="100%" height={140}>
      <AreaChart data={data} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
        <defs>
          <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 10, fontFamily: 'Share Tech Mono' }}
          tickFormatter={v => v?.slice(5)} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#475569', fontSize: 10, fontFamily: 'Share Tech Mono' }}
          axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="count" name="Quests" stroke="#6366f1" strokeWidth={2}
          fill="url(#xpGrad)" dot={{ fill: '#6366f1', r: 3, strokeWidth: 0 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

const DIFF_COLORS = { easy: '#4ade80', medium: '#facc15', hard: '#f97316', boss: '#ef4444' }

export function DifficultyBreakdown({ data }) {
  if (!data?.length) return (
    <div className="h-[140px] flex items-center justify-center text-xs font-mono text-slate-700">NO DATA YET</div>
  )

  const formatted = data.map(d => ({ name: d._id?.toUpperCase() || 'EASY', count: d.count, xp: d.totalXp }))

  return (
    <ResponsiveContainer width="100%" height={140}>
      <BarChart data={formatted} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
        <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10, fontFamily: 'Share Tech Mono' }}
          axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#475569', fontSize: 10, fontFamily: 'Share Tech Mono' }}
          axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" name="Quests" radius={[2, 2, 0, 0]}>
          {formatted.map((entry, i) => (
            <Cell key={i} fill={DIFF_COLORS[entry.name?.toLowerCase()] || '#6366f1'} opacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
