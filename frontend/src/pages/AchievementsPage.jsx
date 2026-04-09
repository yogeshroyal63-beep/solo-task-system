import { useAuth } from '../context/AuthContext'
import SystemPanel from '../components/ui/SystemPanel'

const ALL_ACHIEVEMENTS = [
  { key: 'first_quest',   title: 'First Quest',       description: 'Complete your first task',          xpBonus: 50,   icon: '⚔️',  rarity: 'common',    condition: 'Complete 1 task' },
  { key: 'streak_3',     title: 'Awakening',          description: '3-day streak',                      xpBonus: 100,  icon: '🔥',  rarity: 'common',    condition: '3 day streak' },
  { key: 'streak_7',     title: "Hunter's Resolve",   description: '7-day streak',                      xpBonus: 250,  icon: '💠',  rarity: 'rare',      condition: '7 day streak' },
  { key: 'streak_30',    title: 'Shadow Monarch',     description: '30-day streak',                     xpBonus: 1000, icon: '👑',  rarity: 'legendary', condition: '30 day streak' },
  { key: 'rank_up_d',    title: 'Rank D Achieved',    description: 'Reached D Rank',                    xpBonus: 200,  icon: '🟢',  rarity: 'common',    condition: 'Reach level 5' },
  { key: 'rank_up_s',    title: 'S-Rank Hunter',      description: 'Reached S Rank',                    xpBonus: 2000, icon: '🔴',  rarity: 'legendary', condition: 'Reach level 30' },
  { key: 'boss_slayer',  title: 'Boss Slayer',        description: 'Complete a Boss-tier task',         xpBonus: 300,  icon: '🐉',  rarity: 'rare',      condition: 'Complete a boss task' },
  { key: 'tasks_10',     title: 'Dungeon Clearer',    description: 'Complete 10 tasks',                 xpBonus: 150,  icon: '🗡️',  rarity: 'common',    condition: 'Complete 10 tasks' },
  { key: 'tasks_100',    title: 'Raid Leader',        description: 'Complete 100 tasks',                xpBonus: 1000, icon: '🏆',  rarity: 'epic',      condition: 'Complete 100 tasks' },
  { key: 'no_miss_week', title: 'Flawless Hunter',   description: 'No missed tasks in 7 days',         xpBonus: 500,  icon: '✨',  rarity: 'epic',      condition: '7 days no misses' },
]

const RARITY_STYLES = {
  common:    { color: '#9ca3af', glow: 'rgba(156,163,175,0.2)', label: 'COMMON',    border: 'rgba(156,163,175,0.2)' },
  rare:      { color: '#3b82f6', glow: 'rgba(59,130,246,0.2)',  label: 'RARE',      border: 'rgba(59,130,246,0.25)' },
  epic:      { color: '#a855f7', glow: 'rgba(168,85,247,0.2)',  label: 'EPIC',      border: 'rgba(168,85,247,0.25)' },
  legendary: { color: '#fbbf24', glow: 'rgba(251,191,36,0.25)', label: 'LEGENDARY', border: 'rgba(251,191,36,0.3)'  },
}

function AchievementCard({ achievement, unlocked }) {
  const r = RARITY_STYLES[achievement.rarity]
  return (
    <div
      className="relative rounded-sm border transition-all duration-300 overflow-hidden"
      style={{
        borderColor: unlocked ? r.border : 'rgba(30,32,60,0.8)',
        background: unlocked ? `linear-gradient(135deg, ${r.glow}, transparent)` : 'rgba(8,12,26,0.6)',
        boxShadow: unlocked ? `0 0 30px ${r.glow}` : 'none',
        filter: unlocked ? 'none' : 'grayscale(0.8)',
      }}
    >
      {/* Corner marks on unlocked */}
      {unlocked && (
        <>
          <span className="absolute top-0 left-0 w-2.5 h-2.5" style={{ borderTop: `2px solid ${r.color}80`, borderLeft: `2px solid ${r.color}80` }} />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5" style={{ borderBottom: `2px solid ${r.color}80`, borderRight: `2px solid ${r.color}80` }} />
        </>
      )}

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl" style={{ filter: unlocked ? 'none' : 'grayscale(1)' }}>{achievement.icon}</span>
            <div>
              <div className="font-system font-semibold text-sm" style={{ color: unlocked ? r.color : '#334155' }}>
                {achievement.title}
              </div>
              <div className="font-mono text-xs" style={{ color: unlocked ? r.color + 'aa' : '#1e293b' }}>
                {r.label}
              </div>
            </div>
          </div>
          {unlocked
            ? <span className="text-xs font-mono text-green-400 shrink-0">✓ UNLOCKED</span>
            : <span className="text-xs font-mono text-slate-700 shrink-0">LOCKED</span>}
        </div>

        <p className="text-xs text-slate-600 font-system leading-relaxed">{achievement.description}</p>

        <div className="flex items-center justify-between pt-1 border-t border-white/5">
          <span className="text-xs font-mono text-slate-700">{achievement.condition}</span>
          <span className="text-xs font-mono" style={{ color: unlocked ? '#a5b4fc' : '#1e293b' }}>
            +{achievement.xpBonus} XP
          </span>
        </div>
      </div>
    </div>
  )
}

export default function AchievementsPage() {
  const { user } = useAuth()
  const unlocked = user?.achievements || []
  const unlockedCount = unlocked.length
  const totalCount = ALL_ACHIEVEMENTS.length
  const totalXpEarned = ALL_ACHIEVEMENTS.filter(a => unlocked.includes(a.key)).reduce((s, a) => s + a.xpBonus, 0)

  const grouped = {
    legendary: ALL_ACHIEVEMENTS.filter(a => a.rarity === 'legendary'),
    epic:      ALL_ACHIEVEMENTS.filter(a => a.rarity === 'epic'),
    rare:      ALL_ACHIEVEMENTS.filter(a => a.rarity === 'rare'),
    common:    ALL_ACHIEVEMENTS.filter(a => a.rarity === 'common'),
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="font-mono text-xs tracking-[0.4em] text-indigo-500 uppercase mb-1">Hunter Record</div>
          <div className="font-display text-3xl tracking-widest text-white">ACHIEVEMENTS</div>
        </div>
        <div className="text-right">
          <div className="font-display text-4xl text-indigo-300">{unlockedCount}<span className="text-slate-600 text-2xl">/{totalCount}</span></div>
          <div className="font-mono text-xs text-slate-600">Unlocked</div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <SystemPanel className="p-4 text-center space-y-1">
          <div className="font-display text-3xl text-green-400">{unlockedCount}</div>
          <div className="font-mono text-xs text-slate-600">UNLOCKED</div>
        </SystemPanel>
        <SystemPanel className="p-4 text-center space-y-1">
          <div className="font-display text-3xl text-slate-600">{totalCount - unlockedCount}</div>
          <div className="font-mono text-xs text-slate-600">REMAINING</div>
        </SystemPanel>
        <SystemPanel className="p-4 text-center space-y-1">
          <div className="font-display text-3xl text-indigo-300">{totalXpEarned.toLocaleString()}</div>
          <div className="font-mono text-xs text-slate-600">BONUS XP EARNED</div>
        </SystemPanel>
      </div>

      {/* Progress bar */}
      <SystemPanel className="p-5 space-y-2">
        <div className="flex justify-between font-mono text-xs text-slate-600">
          <span>HUNTER COMPLETION</span>
          <span>{Math.round((unlockedCount / totalCount) * 100)}%</span>
        </div>
        <div className="h-2 bg-black/60 rounded-full border border-indigo-500/10 overflow-hidden">
          <div className="xp-bar-fill h-full rounded-full" style={{ width: `${(unlockedCount / totalCount) * 100}%` }} />
        </div>
      </SystemPanel>

      {/* Achievements by rarity */}
      {Object.entries(grouped).map(([rarity, achievements]) => {
        const r = RARITY_STYLES[rarity]
        const hasUnlocked = achievements.some(a => unlocked.includes(a.key))
        return (
          <div key={rarity} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: r.color }}>{r.label}</div>
              <div className="flex-1 h-px" style={{ background: r.color + '20' }} />
              <div className="font-mono text-xs text-slate-700">
                {achievements.filter(a => unlocked.includes(a.key)).length}/{achievements.length}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {achievements.map(a => (
                <AchievementCard key={a.key} achievement={a} unlocked={unlocked.includes(a.key)} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
