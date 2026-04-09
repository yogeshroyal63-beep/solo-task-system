import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import HunterAvatar from '../hunter/HunterAvatar'
import RankBadge from '../ui/RankBadge'
import XPBar from '../ui/XPBar'

const NAV_ITEMS = [
  { id: 'dashboard',     label: 'STATUS',       icon: '⬡' },
  { id: 'quests',        label: 'QUESTS',        icon: '⚔' },
  { id: 'achievements',  label: 'ACHIEVEMENTS',  icon: '◈' },
]

export default function Navbar({ activePage, onNavigate }) {
  const { user, logout } = useAuth()
  const [showLogout, setShowLogout] = useState(false)

  if (!user) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 border-b border-indigo-500/15 bg-black/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-display text-xl tracking-[0.3em] text-white"
            style={{ textShadow: '0 0 20px rgba(99,102,241,0.6)' }}>
            SOLO SYSTEM
          </span>
          <span className="hidden sm:block font-mono text-xs text-indigo-600 tracking-widest">v7.3</span>
        </div>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-[0.2em] uppercase
                border rounded-sm transition-all duration-200
                ${activePage === item.id
                  ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-300'
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-indigo-500/20'}
              `}
            >
              <span>{item.icon}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Hunter info */}
        <div className="flex items-center gap-4 shrink-0">
          {/* XP — desktop only */}
          <div className="hidden lg:block w-40">
            <XPBar xp={user.xp || 0} level={user.level || 1} compact />
          </div>

          <RankBadge rank={user.rank || 'E'} size="sm" />

          {/* Avatar + logout */}
          <div className="relative">
            <button onClick={() => setShowLogout(p => !p)} className="flex items-center gap-2 group">
              <HunterAvatar hunterClass={user.hunterClass} rank={user.rank || 'E'} size="sm" />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-mono text-slate-300 tracking-wider">{user.username}</div>
                <div className="text-xs text-slate-600">Lv.{user.level}</div>
              </div>
            </button>

            {showLogout && (
              <div className="absolute top-full right-0 mt-2 w-40 system-panel border border-indigo-500/20 rounded-sm overflow-hidden">
                <button
                  onClick={() => { setShowLogout(false); logout() }}
                  className="w-full px-4 py-3 text-xs font-mono tracking-widest text-red-400 hover:bg-red-500/10 transition-colors text-left uppercase"
                >
                  ⏻ Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Punishment bar */}
      {user.punishmentActive && (
        <div className="bg-red-900/20 border-t border-red-500/20 px-6 py-2 flex items-center gap-3">
          <span className="text-red-400 text-xs font-mono animate-pulse">⚠ SYSTEM ALERT</span>
          <span className="text-red-300/70 text-xs font-system flex-1 truncate">{user.punishmentMessage}</span>
        </div>
      )}
    </nav>
  )
}
