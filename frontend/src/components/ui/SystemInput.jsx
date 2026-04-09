export default function SystemInput({ label, type = 'text', value, onChange, placeholder, className = '', required = false, min, max }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-xs font-mono tracking-[0.2em] text-indigo-400 uppercase">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          className="
            w-full bg-black/40 border border-indigo-500/25 rounded-sm
            px-4 py-3 text-sm font-system text-slate-200
            placeholder:text-slate-600
            focus:outline-none focus:border-indigo-500/60 focus:bg-black/60
            focus:shadow-[0_0_20px_rgba(99,102,241,0.1)]
            transition-all duration-200
          "
        />
        <span className="absolute bottom-0 left-0 w-0 h-px bg-indigo-500 transition-all duration-300 group-focus-within:w-full" />
      </div>
    </div>
  )
}
