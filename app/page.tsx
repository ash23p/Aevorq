"use client"

import { useState, useEffect } from 'react'
import { BiometricLogin } from '@/components/biometric-login'
import { Onboarding } from '@/components/onboarding'
import { Dashboard } from '@/components/dashboard'
import { getState, setState, resetState, addOnboardedMember, type User } from '@/lib/store'

type AppPhase = 'login' | 'onboarding' | 'dashboard'

export default function Home() {
  const [phase, setPhase] = useState<AppPhase>('login')
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const state = getState()
    if (state.user && state.onboardingComplete) {
      setUser(state.user)
      setPhase('dashboard')
    }
  }, [])

  const handleLoginComplete = () => {
    const state = getState()
    if (state.user && state.onboardingComplete) {
      setUser(state.user)
      setPhase('dashboard')
    } else {
      setPhase('onboarding')
    }
  }

  const handleOnboardingComplete = (newUser: User) => {
    setUser(newUser)
    setState({ user: newUser, onboardingComplete: true })
    if (newUser.role !== 'admin') {
      addOnboardedMember(newUser)
    }
    setPhase('dashboard')
  }

  const handleLogout = () => {
    resetState()
    setUser(null)
    setPhase('login')
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[rgba(0,163,255,0.3)] border-t-[#00A3FF]" />
      </div>
    )
  }

  return (
    <main>
      {phase === 'login' && <BiometricLogin onComplete={handleLoginComplete} />}
      {phase === 'onboarding' && <Onboarding onComplete={handleOnboardingComplete} />}
      {phase === 'dashboard' && user && <Dashboard user={user} onLogout={handleLogout} />}
    </main>
  )
}
