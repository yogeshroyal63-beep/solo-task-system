import { useEffect, useState } from 'react'

let toastQueue = []
let listeners = []

export const showToast = (message, type = 'system') => {
  const id = Date.now()
  toastQueue = [...toastQueue, { id, message, type }]
  listeners.forEach(fn => fn([...toastQueue]))
  setTimeout(() => {
    toastQueue = toastQueue.filter(t => t.id !== id)
    listeners.forEach(fn => fn([...toastQueue]))
  }, 4000)
}

export default function SystemToast() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const handler = (q) => setToasts([...q])
    listeners.push(handler)
    return () => { listeners = listeners.filter(l => l !== handler) }
  }, [])

  const typeStyles = {
    system:  'border-indigo-500/50 text-indigo-300 bg-indigo-500/10',
    success: 'border-green-500/50 text-green-300 bg-green-500/10',
    danger:  'border-red-500/50 text-red-300 bg-red-500/10',
    gold:    'border-yellow-500/50 text-yellow-300 bg-yellow-500/10',
  }

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-3 items-center pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`system-alert px-6 py-3 border rounded-sm font-mono text-sm tracking-widest uppercase backdrop-blur-md ${typeStyles[t.type] || typeStyles.system}`}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
