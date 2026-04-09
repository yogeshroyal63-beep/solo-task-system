export default function SystemPanel({ children, className = '', glow = false, danger = false, onClick }) {
  const glowStyle = danger
    ? 'border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.08)]'
    : glow
    ? 'border-indigo-500/50 shadow-[0_0_60px_rgba(99,102,241,0.15)]'
    : 'border-indigo-500/20 shadow-[0_0_40px_rgba(99,102,241,0.05)]'

  return (
    <div
      onClick={onClick}
      className={`
        relative system-panel rounded-sm
        ${glowStyle}
        ${onClick ? 'cursor-pointer system-panel-hover' : ''}
        ${className}
      `}
    >
      {/* Corner decorations */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-indigo-500/60" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-indigo-500/60" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-indigo-500/60" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-indigo-500/60" />
      {children}
    </div>
  )
}
