import { HUNTER_CLASSES, RANK_CONFIG } from '../../utils/constants'

const CLASS_SVGS = {
  shadow_knight: (color) => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="sg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#sg)" />
      <circle cx="50" cy="35" r="12" fill="none" stroke={color} strokeWidth="2" />
      <path d="M30 85 Q50 55 70 85" fill="none" stroke={color} strokeWidth="2" />
      <path d="M50 47 L50 70" stroke={color} strokeWidth="2" />
      <path d="M38 58 L62 58" stroke={color} strokeWidth="2" />
      <path d="M45 75 L55 75 L50 90 Z" fill={color} opacity="0.8" />
      {[0,60,120,180,240,300].map((a,i) => (
        <circle key={i} cx={50 + 40*Math.cos(a*Math.PI/180)} cy={50 + 40*Math.sin(a*Math.PI/180)} r="2" fill={color} opacity="0.5" />
      ))}
    </svg>
  ),
  berserker: (color) => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="bg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#bg2)" />
      <circle cx="50" cy="33" r="13" fill="none" stroke={color} strokeWidth="2.5" />
      <path d="M25 90 L38 60 L50 75 L62 60 L75 90" fill="none" stroke={color} strokeWidth="2.5" />
      <path d="M20 45 L35 55 M80 45 L65 55" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 46 L50 60" stroke={color} strokeWidth="2.5" />
      <polygon points="42,80 58,80 55,95 45,95" fill={color} opacity="0.7" />
    </svg>
  ),
  arcane_mage: (color) => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="mg" cx="50%" cy="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#mg)" />
      <circle cx="50" cy="32" r="11" fill="none" stroke={color} strokeWidth="2" />
      <path d="M30 90 L50 60 L70 90" fill="none" stroke={color} strokeWidth="2" />
      <path d="M50 43 L50 60" stroke={color} strokeWidth="2" />
      <polygon points="50,10 53,18 61,18 55,23 57,31 50,26 43,31 45,23 39,18 47,18" fill={color} opacity="0.9" />
      {[30,90,150,210,270,330].map((a,i)=>(
        <line key={i} x1="50" y1="50" x2={50+35*Math.cos(a*Math.PI/180)} y2={50+35*Math.sin(a*Math.PI/180)} stroke={color} strokeWidth="0.5" opacity="0.3" />
      ))}
    </svg>
  ),
  iron_sentinel: (color) => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="ig" cx="50%" cy="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#ig)" />
      <rect x="35" y="20" width="30" height="25" rx="2" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="50" cy="32" r="8" fill="none" stroke={color} strokeWidth="1.5" />
      <rect x="28" y="45" width="44" height="40" rx="3" fill="none" stroke={color} strokeWidth="2.5" />
      <path d="M35 55 L65 55 M35 65 L65 65 M35 75 L65 75" stroke={color} strokeWidth="1" opacity="0.4" />
      <rect x="43" y="82" width="14" height="10" fill={color} opacity="0.6" />
    </svg>
  ),
  phantom_assassin: (color) => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <radialGradient id="pg" cx="50%" cy="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#pg)" />
      <circle cx="50" cy="33" r="10" fill="none" stroke={color} strokeWidth="2" />
      <path d="M35 43 Q25 55 30 85 L50 75 L70 85 Q75 55 65 43" fill="none" stroke={color} strokeWidth="2" />
      <path d="M50 43 L50 75" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <path d="M20 40 L35 50 M80 40 L65 50" stroke={color} strokeWidth="1.5" opacity="0.4" />
      <path d="M65 30 L85 15 M35 30 L15 15" stroke={color} strokeWidth="1.5" opacity="0.6" strokeDasharray="3,3" />
    </svg>
  ),
}

export default function HunterAvatar({ hunterClass, rank, size = 'md' }) {
  const cls = HUNTER_CLASSES.find(c => c.id === hunterClass)
  const rankCfg = RANK_CONFIG[rank] || RANK_CONFIG.E
  const color = cls?.color || '#6366f1'

  const sizes = { sm: 'w-12 h-12', md: 'w-20 h-20', lg: 'w-32 h-32', xl: 'w-48 h-48' }

  return (
    <div className={`relative ${sizes[size]} rounded-full`}
      style={{ border: `1px solid ${color}40`, boxShadow: `0 0 30px ${color}30, inset 0 0 20px ${color}10` }}>
      <div className="w-full h-full rounded-full overflow-hidden p-2" style={{ background: `${color}08` }}>
        {cls && CLASS_SVGS[hunterClass]?.(color)}
      </div>
      {/* Rank badge overlay */}
      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-display"
        style={{ background: rankCfg.color + '20', border: `1px solid ${rankCfg.color}60`, color: rankCfg.color, fontSize: '10px' }}>
        {rank}
      </div>
    </div>
  )
}
