import { RANK_CONFIG } from '../../utils/constants'

export default function RankBadge({ rank, size = 'md' }) {
  const cfg = RANK_CONFIG[rank] || RANK_CONFIG.E
  const sizes = {
    sm: 'text-sm px-2 py-0.5',
    md: 'text-base px-3 py-1',
    lg: 'text-2xl px-5 py-2',
    xl: 'text-4xl px-6 py-3',
  }

  return (
    <span
      className={`font-display tracking-wider border rounded-sm inline-flex items-center justify-center ${sizes[size]}`}
      style={{
        color: cfg.color,
        borderColor: cfg.color + '60',
        background: cfg.color + '12',
        textShadow: `0 0 15px ${cfg.color}`,
        boxShadow: `0 0 20px ${cfg.glow}, inset 0 0 20px ${cfg.color}10`,
      }}
    >
      {rank}
    </span>
  )
}
