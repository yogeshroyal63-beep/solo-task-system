export default function SystemButton({ children, onClick, variant = 'primary', className = '', disabled = false, type = 'button' }) {
  const variants = {
    primary: 'bg-indigo-600/20 border-indigo-500/60 hover:bg-indigo-600/40 hover:border-indigo-400 text-indigo-200 hover:text-white',
    danger:  'bg-red-600/20 border-red-500/60 hover:bg-red-600/40 hover:border-red-400 text-red-300 hover:text-white',
    ghost:   'bg-transparent border-indigo-500/30 hover:bg-indigo-600/10 hover:border-indigo-500/60 text-indigo-400 hover:text-indigo-200',
    gold:    'bg-yellow-600/20 border-yellow-500/60 hover:bg-yellow-600/40 hover:border-yellow-400 text-yellow-300 hover:text-white',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        btn-system px-5 py-2.5 text-sm rounded-sm border
        transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  )
}
