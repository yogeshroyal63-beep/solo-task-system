import { useState } from 'react'
import { DIFFICULTY_CONFIG } from '../../utils/constants'
import SystemButton from '../ui/SystemButton'
import { format, isPast, isToday } from 'date-fns'

export default function QuestCard({ task, onComplete, onDelete }) {
  const [completing, setCompleting] = useState(false)
  const diff = DIFFICULTY_CONFIG[task.difficulty] || DIFFICULTY_CONFIG.easy
  const deadline = new Date(task.deadline)
  const overdue = isPast(deadline) && !task.completed
  const dueToday = isToday(deadline)

  const handleComplete = async () => {
    setCompleting(true)
    try { await onComplete(task._id) }
    finally { setCompleting(false) }
  }

  return (
    <div
      className={`
        relative rounded-sm border transition-all duration-300 overflow-hidden group
        ${task.completed
          ? 'border-green-500/20 bg-green-500/3 opacity-60'
          : task.missed
          ? 'border-red-500/20 bg-red-500/3'
          : overdue
          ? 'border-red-500/30 bg-red-500/5'
          : 'border-indigo-500/20 hover:border-indigo-500/40 bg-[#0a0e1f]/80'}
      `}
    >
      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-300"
        style={{ background: task.completed ? '#4ade80' : task.missed ? '#ef4444' : diff.color }} />

      <div className="px-5 py-4 pl-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0 space-y-1.5">
            {/* Title */}
            <div className={`font-system font-semibold text-base leading-snug
              ${task.completed ? 'line-through text-slate-600' : task.missed ? 'text-red-300/70' : 'text-slate-200'}`}>
              {task.title}
            </div>

            {/* Description */}
            {task.description && (
              <p className="text-xs text-slate-600 leading-relaxed truncate">{task.description}</p>
            )}

            {/* Meta row */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Difficulty badge */}
              <span className={`text-xs font-mono border rounded-sm px-2 py-0.5 tracking-wider ${diff.className}`}>
                {diff.icon} {diff.label}
              </span>

              {/* XP */}
              <span className="text-xs font-mono text-indigo-400">+{task.xpReward} XP</span>

              {/* Deadline */}
              <span className={`text-xs font-mono ${overdue ? 'text-red-400' : dueToday ? 'text-yellow-400' : 'text-slate-600'}`}>
                {overdue ? '⚠ OVERDUE · ' : dueToday ? '⏰ TODAY · ' : ''}
                {format(deadline, 'MMM d, HH:mm')}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {!task.completed && !task.missed && (
              <SystemButton onClick={handleComplete} disabled={completing} className="text-xs py-1.5 px-4">
                {completing ? '...' : 'COMPLETE'}
              </SystemButton>
            )}
            {task.completed && (
              <span className="text-green-400 font-mono text-xs tracking-wider">✓ DONE</span>
            )}
            {task.missed && (
              <span className="text-red-400 font-mono text-xs tracking-wider">✗ MISSED</span>
            )}
            <button
              onClick={() => onDelete(task._id)}
              className="text-slate-700 hover:text-red-400 transition-colors text-xs font-mono px-2 py-1.5 opacity-0 group-hover:opacity-100"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
