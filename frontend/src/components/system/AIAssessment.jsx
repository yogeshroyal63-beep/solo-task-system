import { useState } from 'react'
import { aiAPI } from '../../services/api'
import SystemButton from '../ui/SystemButton'
import SystemPanel from '../ui/SystemPanel'

export default function AIAssessment() {
  const [assessment, setAssessment] = useState(null)
  const [loading, setLoading]       = useState(false)
  const [visible, setVisible]       = useState(false)

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await aiAPI.getAssessment()
      setAssessment(res.data.assessment)
      setVisible(true)
    } catch {
      setAssessment('The System is unavailable. Continue your quests, Hunter.')
      setVisible(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {!visible ? (
        <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
          <div className="text-3xl opacity-50">◈</div>
          <p className="font-mono text-xs text-slate-600 tracking-widest">
            REQUEST A SYSTEM ASSESSMENT
          </p>
          <p className="font-system text-xs text-slate-700 max-w-xs">
            The AI System Analyst will evaluate your performance and deliver a verdict.
          </p>
          <SystemButton onClick={fetch} disabled={loading} variant="ghost">
            {loading ? '[ ANALYZING... ]' : '[ INVOKE SYSTEM ANALYST ]'}
          </SystemButton>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2 pb-2 border-b border-indigo-500/10">
            <span className="text-indigo-400 text-sm">◈</span>
            <span className="font-mono text-xs tracking-[0.3em] text-indigo-400 uppercase">System Assessment</span>
          </div>

          <div className="relative">
            {/* Scan line effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-sm">
              <div className="absolute w-full h-px bg-indigo-400/10" style={{ animation: 'scanline 4s linear infinite' }} />
            </div>

            <div className="bg-black/40 border border-indigo-500/15 rounded-sm p-5">
              <p className="font-system text-sm text-slate-300 leading-relaxed">
                {assessment}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-mono text-xs text-slate-700">— System Analyst, AI Division</span>
            <SystemButton onClick={() => { setVisible(false); setAssessment(null) }} variant="ghost" className="text-xs py-1.5 px-3">
              Refresh
            </SystemButton>
          </div>
        </div>
      )}
    </div>
  )
}
