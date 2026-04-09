import { useState, useCallback } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import ParticleField from './components/ui/ParticleField'
import SystemToast from './components/ui/SystemToast'
import Navbar from './components/system/Navbar'
import WelcomeOverlay from './components/system/WelcomeOverlay'

import BootPage        from './pages/BootPage'
import GatePage        from './pages/GatePage'
import AuthPage        from './pages/AuthPage'
import ClassSelectPage from './pages/ClassSelectPage'
import DashboardPage   from './pages/DashboardPage'
import QuestBoardPage  from './pages/QuestBoardPage'
import AchievementsPage from './pages/AchievementsPage'

// App phases:
// boot → gate → auth → (classSelect if new) → welcome → main
// main pages: dashboard | quests | achievements

function AppInner() {
  const { user, loading } = useAuth()

  const [phase, setPhase]         = useState('boot')
  const [activePage, setActivePage] = useState('dashboard')
  const [welcome, setWelcome]     = useState(null) // { isReturning: bool }

  const handleBootDone  = useCallback(() => setPhase('gate'), [])
  const handleGateEnter = useCallback(() => setPhase('auth'), [])

  const handleAuthSuccess = useCallback((type) => {
    // type: 'returning' | 'new'
    if (type === 'new') {
      setPhase('classSelect')
    } else {
      setWelcome({ isReturning: true })
      setPhase('welcome')
    }
  }, [])

  const handleClassComplete = useCallback(() => {
    setWelcome({ isReturning: false })
    setPhase('welcome')
  }, [])

  const handleWelcomeDone = useCallback(() => {
    setPhase('main')
    setWelcome(null)
  }, [])

  if (loading) return null

  // If user is already logged in and we're still at boot/gate/auth, skip ahead
  if (user && (phase === 'boot' || phase === 'gate' || phase === 'auth')) {
    if (!user.hunterClass) {
      // needs class selection
    } else if (phase !== 'main' && phase !== 'welcome' && phase !== 'classSelect') {
      return (
        <>
          <SystemToast />
          <ParticleField count={40} />
          <WelcomeOverlay user={user} isReturning onDismiss={() => setPhase('main')} />
        </>
      )
    }
  }

  return (
    <div className="min-h-screen bg-void relative scanlines">
      <SystemToast />

      {/* Boot */}
      {phase === 'boot' && <BootPage onComplete={handleBootDone} />}

      {/* Gate */}
      {phase === 'gate' && <GatePage onEnter={handleGateEnter} />}

      {/* Auth */}
      {phase === 'auth' && <AuthPage onSuccess={handleAuthSuccess} />}

      {/* Class select */}
      {phase === 'classSelect' && <ClassSelectPage onComplete={handleClassComplete} />}

      {/* Welcome overlay */}
      {phase === 'welcome' && welcome && user && (
        <>
          <ParticleField count={60} />
          <WelcomeOverlay user={user} isReturning={welcome.isReturning} onDismiss={handleWelcomeDone} />
        </>
      )}

      {/* Main app */}
      {phase === 'main' && user && (
        <>
          <ParticleField count={35} color="#6366f1" />
          <Navbar activePage={activePage} onNavigate={setActivePage} />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
            {activePage === 'dashboard'    && <DashboardPage />}
            {activePage === 'quests'       && <QuestBoardPage />}
            {activePage === 'achievements' && <AchievementsPage />}
          </main>
        </>
      )}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
