import { useEffect, useState, useCallback } from 'react'
import { taskAPI, aiAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { DIFFICULTY_CONFIG } from '../utils/constants'
import SystemPanel from '../components/ui/SystemPanel'
import SystemButton from '../components/ui/SystemButton'
import SystemInput from '../components/ui/SystemInput'
import QuestCard from '../components/system/QuestCard'
import LevelUpOverlay from '../components/system/LevelUpOverlay'
import { showToast } from '../components/ui/SystemToast'

const FILTERS = ['all', 'active', 'completed', 'missed']

export default function QuestBoardPage() {
  const { user, updateUser } = useAuth()
  const [tasks, setTasks]   = useState([])
  const [filter, setFilter] = useState('active')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [levelUp, setLevelUp] = useState(null)

  const [form, setForm] = useState({ title: '', description: '', difficulty: 'medium', deadline: '' })
  const [submitting, setSubmitting] = useState(false)
  const [aiHint, setAiHint]         = useState(null)
  const [aiLoading, setAiLoading]   = useState(false)

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const loadTasks = useCallback(async () => {
    setLoading(true)
    try {
      const res = await taskAPI.getAll(filter !== 'all' ? { status: filter } : {})
      setTasks(res.data.tasks)
    } catch { showToast('Failed to load quests', 'danger') }
    finally { setLoading(false) }
  }, [filter])

  useEffect(() => { loadTasks() }, [loadTasks])

  const getAiSuggestion = async () => {
    if (!form.title) return
    setAiLoading(true)
    try {
      const res = await aiAPI.suggestDifficulty(form.title, form.description)
      setAiHint(res.data)
      setForm(p => ({ ...p, difficulty: res.data.difficulty }))
    } catch { /* silently skip */ }
    finally { setAiLoading(false) }
  }

  const handleSubmit = async () => {
    if (!form.title || !form.deadline) { showToast('Title and deadline are required', 'danger'); return }
    setSubmitting(true)
    try {
      await taskAPI.create(form)
      setForm({ title: '', description: '', difficulty: 'medium', deadline: '' })
      setAiHint(null)
      setShowForm(false)
      showToast('Quest added to the board', 'system')
      if (filter === 'active' || filter === 'all') loadTasks()
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create quest', 'danger')
    } finally { setSubmitting(false) }
  }

  const handleComplete = async (id) => {
    try {
      const res = await taskAPI.complete(id)
      const data = res.data
      showToast(`+${data.gainedXp} XP — Quest Complete`, 'success')

      if (data.leveledUp) {
        updateUser({ level: data.newLevel, rank: data.newRank, xp: data.user.xp })
        setLevelUp({ level: data.newLevel, rank: data.newRank })
      } else {
        updateUser({ xp: data.user.xp, level: data.user.level, rank: data.user.rank, streak: data.user.streak })
      }

      if (data.newAchievements?.length) {
        data.newAchievements.forEach(a => showToast(`Achievement Unlocked: ${a.title}`, 'gold'))
        updateUser({ achievements: data.user.achievements })
      }

      loadTasks()
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to complete quest', 'danger')
    }
  }

  const handleDelete = async (id) => {
    try {
      await taskAPI.delete(id)
      showToast('Quest removed', 'system')
      loadTasks()
    } catch { showToast('Failed to remove quest', 'danger') }
  }

  const activeTasks   = tasks.filter(t => !t.completed && !t.missed)
  const completedTasks = tasks.filter(t => t.completed)
  const missedTasks   = tasks.filter(t => t.missed)

  return (
    <>
      {levelUp && <LevelUpOverlay level={levelUp.level} rank={levelUp.rank} onDismiss={() => setLevelUp(null)} />}

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-xs tracking-[0.4em] text-indigo-500 uppercase mb-1">Hunter Quest Board</div>
            <div className="font-display text-3xl tracking-widest text-white">ACTIVE DIRECTIVES</div>
          </div>
          <SystemButton onClick={() => setShowForm(p => !p)} variant={showForm ? 'ghost' : 'primary'}>
            {showForm ? '[ CANCEL ]' : '[ + NEW QUEST ]'}
          </SystemButton>
        </div>

        {/* Create quest form */}
        {showForm && (
          <SystemPanel glow className="p-6 space-y-5 animate-slide-up">
            <div className="font-mono text-xs tracking-[0.3em] text-indigo-400 uppercase border-b border-indigo-500/10 pb-3">
              ⚔ Declare New Quest
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <SystemInput label="Quest Title" value={form.title} onChange={set('title')} placeholder="What must be done?" />
              </div>
              <div className="md:col-span-2">
                <SystemInput label="Description (optional)" value={form.description} onChange={set('description')} placeholder="Details..." />
              </div>

              {/* Difficulty */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono tracking-[0.2em] text-indigo-400 uppercase">Difficulty</label>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(DIFFICULTY_CONFIG).map(([key, cfg]) => (
                    <button key={key} onClick={() => { setForm(p => ({ ...p, difficulty: key })); setAiHint(null) }}
                      className={`py-2 text-xs font-mono border rounded-sm tracking-wider transition-all ${cfg.className}
                        ${form.difficulty === key ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-70'}`}>
                      {cfg.icon}
                      <div className="text-xs mt-0.5">{cfg.label}</div>
                      <div className="text-xs opacity-60">+{cfg.xp}</div>
                    </button>
                  ))}
                </div>

                {/* AI suggestion */}
                <div className="flex items-center gap-3 pt-1">
                  <SystemButton onClick={getAiSuggestion} disabled={!form.title || aiLoading} variant="ghost" className="text-xs py-1 px-3">
                    {aiLoading ? '[ ANALYZING... ]' : '[ AI SUGGEST ]'}
                  </SystemButton>
                  {aiHint && (
                    <span className="text-xs font-mono text-indigo-400">
                      System: {aiHint.difficulty} — {aiHint.reasoning}
                    </span>
                  )}
                </div>
              </div>

              {/* Deadline */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono tracking-[0.2em] text-indigo-400 uppercase">Deadline</label>
                <input
                  type="datetime-local"
                  value={form.deadline}
                  onChange={set('deadline')}
                  className="w-full bg-black/40 border border-indigo-500/25 rounded-sm px-4 py-3 text-sm font-system text-slate-200 focus:outline-none focus:border-indigo-500/60 transition-all"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            {/* XP preview */}
            {form.difficulty && (
              <div className="flex items-center gap-2 p-3 border border-indigo-500/10 rounded-sm bg-indigo-500/5">
                <span className="font-mono text-xs text-slate-600">XP REWARD:</span>
                <span className="font-display text-lg text-indigo-300">
                  +{Math.floor((DIFFICULTY_CONFIG[form.difficulty]?.xp || 100) * (user?.xpMultiplier || 1))} XP
                </span>
                {user?.xpMultiplier !== 1 && (
                  <span className="font-mono text-xs text-slate-600">({user?.xpMultiplier}x class modifier)</span>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <SystemButton onClick={() => setShowForm(false)} variant="ghost">Cancel</SystemButton>
              <SystemButton onClick={handleSubmit} disabled={submitting}>
                {submitting ? '[ ADDING... ]' : '[ ADD TO BOARD ]'}
              </SystemButton>
            </div>
          </SystemPanel>
        )}

        {/* Filter tabs */}
        <div className="flex gap-1 border border-indigo-500/15 rounded-sm overflow-hidden w-fit">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 text-xs font-mono tracking-[0.2em] uppercase transition-all duration-200
                ${filter === f ? 'bg-indigo-600/20 text-indigo-300' : 'text-slate-600 hover:text-slate-400 hover:bg-white/3'}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Task list */}
        {loading ? (
          <div className="text-center py-16 font-mono text-xs text-slate-700 tracking-widest animate-pulse">
            [ LOADING QUESTS... ]
          </div>
        ) : tasks.length === 0 ? (
          <SystemPanel className="py-16 text-center space-y-3">
            <div className="text-4xl opacity-20">⚔</div>
            <div className="font-mono text-xs text-slate-700 tracking-widest">NO QUESTS FOUND</div>
            <p className="font-system text-xs text-slate-700">
              {filter === 'active' ? 'Add a new quest to begin your journey.' : `No ${filter} quests.`}
            </p>
          </SystemPanel>
        ) : (
          <div className="space-y-3">
            {/* Active */}
            {(filter === 'all' || filter === 'active') && activeTasks.length > 0 && (
              <div className="space-y-2">
                {filter === 'all' && <div className="font-mono text-xs text-indigo-400 tracking-widest uppercase pb-1">Active ({activeTasks.length})</div>}
                {activeTasks.map(t => <QuestCard key={t._id} task={t} onComplete={handleComplete} onDelete={handleDelete} />)}
              </div>
            )}
            {/* Missed */}
            {(filter === 'all' || filter === 'missed') && missedTasks.length > 0 && (
              <div className="space-y-2">
                {filter === 'all' && <div className="font-mono text-xs text-red-400 tracking-widest uppercase pb-1 pt-2">Missed ({missedTasks.length})</div>}
                {missedTasks.map(t => <QuestCard key={t._id} task={t} onComplete={handleComplete} onDelete={handleDelete} />)}
              </div>
            )}
            {/* Completed */}
            {(filter === 'all' || filter === 'completed') && completedTasks.length > 0 && (
              <div className="space-y-2">
                {filter === 'all' && <div className="font-mono text-xs text-green-400 tracking-widest uppercase pb-1 pt-2">Completed ({completedTasks.length})</div>}
                {completedTasks.map(t => <QuestCard key={t._id} task={t} onComplete={handleComplete} onDelete={handleDelete} />)}
              </div>
            )}
            {filter === 'all' && tasks.length > 0 && activeTasks.length === 0 && missedTasks.length === 0 && completedTasks.length === 0 && (
              <div className="text-center py-8 font-mono text-xs text-slate-700">NO QUESTS MATCH THIS FILTER</div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
