import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { taskAPI } from '../services/api'
import { HUNTER_CLASSES, RANK_CONFIG, xpForLevel } from '../utils/constants'
import SystemPanel from '../components/ui/SystemPanel'
import XPBar from '../components/ui/XPBar'
import RankBadge from '../components/ui/RankBadge'
import HunterAvatar from '../components/hunter/HunterAvatar'
import AIAssessment from '../components/system/AIAssessment'
import { ConsistencyGraph, DifficultyBreakdown } from '../components/system/StatsGraphs'

function StatCard({ label, value, sub, color = '#6366f1', icon }) {
  return (
    <SystemPanel className="p-5 space-y-2">
      <div className="flex items-start justify-between">
        <div className="font-mono text-xs tracking-[0.2em] text-slate-600 uppercase">{label}</div>
        {icon && <span className="text-lg opacity-40">{icon}</span>}
      </div>
      <div className="font-display text-4xl tracking-wider" style={{ color, textShadow: `0 0 20px ${color}50` }}>
        {value}
      </div>
      {sub && <div className="font-mono text-xs text-slate-600">{sub}</div>}
    </SystemPanel>
  )
}

function StreakDisplay({ streak, longestStreak }) {
  const flames = Math.min(streak, 7)
  return (
    <SystemPanel className="p-5 space-y-3">
      <div className="font-mono text-xs tracking-[0.2em] text-slate-600 uppercase">Current Streak</div>
      <div className="flex items-end gap-3">
        <div className="font-display text-4xl text-orange-400" style={{ textShadow: '0 0 20px rgba(251,146,60,0.5)' }}>
          {streak}
        </div>
        <div className="font-mono text-xs text-slate-600 mb-1.5">DAYS</div>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all duration-500"
            style={{ background: i < flames ? '#f97316' : '#1e293b', boxShadow: i < flames ? '0 0 6px rgba(249,115,22,0.6)' : 'none' }} />
        ))}
      </div>
      <div className="font-mono text-xs text-slate-700">Best: {longestStreak} days</div>
    </SystemPanel>
  )
}

function PunishmentBanner({ message, onDismiss }) {
  return (
    <div className="border border-red-500/30 bg-red-500/5 rounded-sm p-4 punishment-active space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-red-400 animate-pulse">⚠</span>
          <span className="font-mono text-xs tracking-[0.3em] text-red-400 uppercase">System Penalty Active</span>
        </div>
        <button onClick={onDismiss} className="text-slate-700 hover:text-slate-500 text-xs font-mono">[ DISMISS ]</button>
      </div>
      <p className="font-system text-sm text-red-300/80 leading-relaxed">{message}</p>
    </div>
  )
}

export default function DashboardPage() {
  const { user, updateUser } = useAuth()
  const [stats, setStats] = useState(null)
  const [loadingStats, setLoadingStats] = useState(true)
  const [showPunishment, setShowPunishment] = useState(false)

  const cls = HUNTER_CLASSES.find(c => c.id === user?.hunterClass)
  const rankCfg = RANK_CONFIG[user?.rank || 'E']

  const loadStats = useCallback(async () => {
    try {
      const res = await taskAPI.getStats()
      setStats(res.data)
    } catch { /* silently fail */ }
    finally { setLoadingStats(false) }
  }, [])

  useEffect(() => {
    loadStats()
    if (user?.punishmentActive) setShowPunishment(true)
  }, [loadStats, user?.punishmentActive])

  const nextRankLevel = rankCfg ? Object.values(RANK_CONFIG).find(r => r.minLevel > (user?.level || 1)) : null

  return (
    <div className="space-y-6">
      {/* Punishment banner */}
      {showPunishment && user?.punishmentMessage && (
        <PunishmentBanner message={user.punishmentMessage} onDismiss={() => setShowPunishment(false)} />
      )}

      {/* Hero section */}
      <SystemPanel glow className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar */}
          <div className="flex items-center gap-5">
            <HunterAvatar hunterClass={user?.hunterClass} rank={user?.rank || 'E'} size="lg" />
            <div className="space-y-1">
              <div className="font-mono text-xs tracking-[0.3em] text-indigo-400 uppercase">Hunter</div>
              <div className="font-display text-3xl tracking-wider text-white">{user?.username}</div>
              <div className="flex items-center gap-2">
                <RankBadge rank={user?.rank || 'E'} size="sm" />
                {cls && (
                  <span className="font-mono text-xs text-slate-500 tracking-wider">
                    {cls.icon} {cls.name}
                  </span>
                )}
              </div>
              <div className="font-mono text-xs text-slate-600">{user?.title || 'E-Rank Hunter'}</div>
            </div>
          </div>

          {/* XP + Level */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-xs tracking-widest text-slate-600">LEVEL</div>
                <div className="font-display text-5xl text-white" style={{ textShadow: '0 0 30px rgba(99,102,241,0.5)' }}>
                  {user?.level || 1}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs tracking-widest text-slate-600">TOTAL XP EARNED</div>
                <div className="font-display text-2xl text-indigo-300">{(user?.totalXpEarned || 0).toLocaleString()}</div>
              </div>
            </div>
            <XPBar xp={user?.xp || 0} level={user?.level || 1} />
            {nextRankLevel && (
              <div className="font-mono text-xs text-slate-700">
                Next Rank Promotion at Level {nextRankLevel.minLevel}
              </div>
            )}
          </div>
        </div>
      </SystemPanel>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Quests Done"    value={stats?.completed || 0}           color="#4ade80" icon="✓" />
        <StatCard label="Total Quests"   value={stats?.total || 0}               color="#6366f1" icon="⚔" />
        <StatCard label="Completion"     value={`${stats?.completionRate || 0}%`} color="#f59e0b" icon="◈" sub="success rate" />
        <StatCard label="Missed"         value={stats?.missed || 0}              color="#ef4444" icon="✗" />
      </div>

      {/* Streak + Graph row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StreakDisplay streak={user?.streak || 0} longestStreak={user?.longestStreak || 0} />

        <SystemPanel className="p-5 lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-mono text-xs tracking-[0.2em] text-slate-600 uppercase">7-Day Completion</div>
            <div className="font-mono text-xs text-indigo-500">QUEST ACTIVITY</div>
          </div>
          {loadingStats ? (
            <div className="h-[140px] flex items-center justify-center text-xs font-mono text-slate-700 animate-pulse">
              LOADING...
            </div>
          ) : (
            <ConsistencyGraph data={stats?.last7 || []} />
          )}
        </SystemPanel>
      </div>

      {/* Difficulty breakdown + AI row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SystemPanel className="p-5 space-y-3">
          <div className="font-mono text-xs tracking-[0.2em] text-slate-600 uppercase">Quest Difficulty Breakdown</div>
          <DifficultyBreakdown data={stats?.xpByDifficulty || []} />
        </SystemPanel>

        <SystemPanel className="p-5">
          <AIAssessment />
        </SystemPanel>
      </div>

      {/* Class info */}
      {cls && (
        <SystemPanel className="p-5">
          <div className="flex items-start gap-6">
            <div>
              <div className="font-mono text-xs tracking-[0.2em] text-slate-600 uppercase mb-3">Active Class</div>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{cls.icon}</span>
                <div>
                  <div className="font-display text-xl tracking-widest" style={{ color: cls.color }}>
                    {cls.name}
                  </div>
                  <div className="font-mono text-xs text-slate-600">{cls.title}</div>
                </div>
              </div>
            </div>
            <div className="flex gap-4 ml-auto">
              <div className="text-center">
                <div className="font-mono text-xs text-green-400">XP BOOST</div>
                <div className="font-display text-xl text-green-300">
                  {cls.stats.xpBoost > 0 ? '+' : ''}{cls.stats.xpBoost}%
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-xs text-red-400">PENALTY</div>
                <div className="font-display text-xl text-red-300">{cls.stats.penalty}%</div>
              </div>
              <div className="text-center">
                <div className="font-mono text-xs text-indigo-400">MULTIPLIER</div>
                <div className="font-display text-xl text-indigo-300">{user?.xpMultiplier?.toFixed(1)}x</div>
              </div>
            </div>
          </div>
        </SystemPanel>
      )}
    </div>
  )
}
