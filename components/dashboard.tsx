"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Vault, Settings, LogOut, Moon, Sun,
  DollarSign, Briefcase, Shield, Eye, EyeOff, User, ChevronRight, Search, Zap, MessageCircle, FolderOpen
} from 'lucide-react'
import { GlassCard } from './glass-card'
import { HeartbeatChart } from './heartbeat-chart'
import { ProjectCard } from './project-card'
import { SmartVault } from './smart-vault'
import { AdminPanel } from './admin-panel'
import { JobSearch } from './job-search'
import { AIBriefBuilder } from './ai-brief-builder'
import { PulseChat } from './pulse-chat'
import { VerifiedPortfolio } from './verified-portfolio'
import { useAevora } from '@/hooks/use-aevora'
import { resetState, initializeSampleData } from '@/lib/store'
import type { User as UserType } from '@/lib/store'

interface DashboardProps {
  user: UserType
  onLogout: () => void
}

type View = 'dashboard' | 'jobs' | 'brief' | 'chat' | 'portfolio' | 'vault' | 'admin'

export function Dashboard({ user, onLogout }: DashboardProps) {
  const { state, update } = useAevora()
  const [activeView, setActiveView] = useState<View>('dashboard')

  // Initialize sample data
  useState(() => { initializeSampleData() })

  const handleFundEscrow = (projectId: string) => {
    const projects = state.projects.map(p =>
      p.id === projectId ? { ...p, escrowFunded: true } : p
    )
    update({ projects })
  }

  const handleAcceptProject = (projectId: string) => {
    const projects = state.projects.map(p =>
      p.id === projectId
        ? { ...p, status: 'in-progress' as const, freelancerId: user.id, commits: 3 }
        : p
    )
    update({ projects })
  }

  const handleLogout = () => {
    resetState()
    onLogout()
  }

  const sidebarItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'jobs' as const, label: 'Find Jobs', icon: Search },
    { id: 'brief' as const, label: 'AI Brief Builder', icon: Zap },
    { id: 'chat' as const, label: 'Pulse Chat', icon: MessageCircle },
    { id: 'portfolio' as const, label: 'My Portfolio', icon: FolderOpen },
    { id: 'vault' as const, label: 'Smart Vault', icon: Vault },
    ...(user.role === 'admin' ? [{ id: 'admin' as const, label: 'Command Center', icon: Settings }] : []),
  ]

  const openProjects = state.projects.filter(p => p.status === 'open')
  const activeProjects = state.projects.filter(p => p.status === 'in-progress')

  return (
    <div className="flex min-h-screen bg-[#050505]">
      {/* Sidebar */}
      <AnimatePresence>
        {!state.zenMode && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass-card fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-[rgba(255,255,255,0.06)] rounded-none"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 px-5 py-6">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(0,163,255,0.15)]">
                <Shield className="h-4 w-4 text-[#00A3FF]" />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#e0e0e0]">Aevora</span>
            </div>

            {/* Nav items */}
            <nav className="flex flex-1 flex-col gap-1 px-3">
              {sidebarItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                    activeView === item.id
                      ? 'bg-[rgba(0,163,255,0.12)] text-[#00A3FF]'
                      : 'text-[#888888] hover:bg-[rgba(255,255,255,0.04)] hover:text-[#e0e0e0]'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* User section */}
            <div className="border-t border-[rgba(255,255,255,0.06)] px-3 py-4">
              <div className="flex items-center gap-3 rounded-xl px-3 py-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(0,163,255,0.15)] text-sm font-semibold text-[#00A3FF]">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#e0e0e0]">{user.name}</p>
                  <p className="text-xs capitalize text-[#888888]">{user.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-[#888888] transition-colors hover:text-[#ff4444]"
                  aria-label="Log out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${state.zenMode ? 'ml-0' : 'ml-64'}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] bg-[rgba(5,5,5,0.8)] px-6 py-4 backdrop-blur-xl">
          <div>
            <h2 className="text-lg font-semibold text-[#e0e0e0]">
              {activeView === 'dashboard' ? 'Dashboard' : activeView === 'jobs' ? 'Find Jobs' : activeView === 'brief' ? 'AI Brief Builder' : activeView === 'chat' ? 'Pulse Chat' : activeView === 'portfolio' ? 'My Portfolio' : activeView === 'vault' ? 'Smart Vault' : 'Command Center'}
            </h2>
            <p className="text-xs text-[#888888]">
              {state.zenMode ? 'Zen Mode Active' : `Welcome back, ${user.name}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Zen mode toggle */}
            <button
              onClick={() => update({ zenMode: !state.zenMode })}
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition-all ${
                state.zenMode
                  ? 'border-[#00FF94] bg-[rgba(0,255,148,0.1)] text-[#00FF94]'
                  : 'border-[rgba(255,255,255,0.08)] text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              {state.zenMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {state.zenMode ? 'Exit Zen' : 'Deep Work'}
            </button>

            {user.skillBadge && (
              <div
                className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs text-[#00FF94]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,163,255,0.1), rgba(0,255,148,0.1))',
                  border: '1px solid rgba(0,255,148,0.2)',
                }}
              >
                <Shield className="h-3.5 w-3.5" />
                Skill Proven
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                {/* Stats row */}
                {!state.zenMode && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <GlassCard className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
                        <DollarSign className="h-5 w-5 text-[#00FF94]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#888888]">Total Earnings</p>
                        <p className="text-xl font-bold text-[#e0e0e0]">
                          ${state.totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    </GlassCard>

                    <GlassCard className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
                        <Briefcase className="h-5 w-5 text-[#00A3FF]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#888888]">Active Projects</p>
                        <p className="text-xl font-bold text-[#e0e0e0]">{activeProjects.length}</p>
                      </div>
                    </GlassCard>

                    <GlassCard className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
                        <User className="h-5 w-5 text-[#00A3FF]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#888888]">Role</p>
                        <p className="text-xl font-bold capitalize text-[#e0e0e0]">{user.role}</p>
                      </div>
                    </GlassCard>
                  </div>
                )}

                {/* Heartbeat chart */}
                <HeartbeatChart />

                {/* Projects */}
                {!state.zenMode && (
                  <>
                    {openProjects.length > 0 && (
                      <div>
                        <div className="mb-4 flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#e0e0e0]">Available Projects</h3>
                          <span className="rounded-full bg-[rgba(0,163,255,0.15)] px-2 py-0.5 text-xs text-[#00A3FF]">
                            {openProjects.length}
                          </span>
                        </div>
                        <div className="flex flex-col gap-4">
                          {openProjects.map(project => (
                            <ProjectCard
                              key={project.id}
                              project={project}
                              onFundEscrow={handleFundEscrow}
                              onAccept={handleAcceptProject}
                              showMatch={user.role === 'freelancer'}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {activeProjects.length > 0 && (
                      <div>
                        <div className="mb-4 flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#e0e0e0]">Active Projects</h3>
                          <span className="rounded-full bg-[rgba(0,255,148,0.15)] px-2 py-0.5 text-xs text-[#00FF94]">
                            {activeProjects.length}
                          </span>
                        </div>
                        <div className="flex flex-col gap-4">
                          {activeProjects.map(project => (
                            <ProjectCard
                              key={project.id}
                              project={project}
                              showMatch={false}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            )}

            {activeView === 'jobs' && (
              <motion.div
                key="jobs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <JobSearch />
              </motion.div>
            )}

            {activeView === 'brief' && (
              <motion.div
                key="brief"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mx-auto max-w-2xl"
              >
                <AIBriefBuilder />
              </motion.div>
            )}

            {activeView === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mx-auto max-w-3xl"
              >
                <PulseChat />
              </motion.div>
            )}

            {activeView === 'portfolio' && (
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <VerifiedPortfolio />
              </motion.div>
            )}

            {activeView === 'vault' && (
              <motion.div
                key="vault"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <SmartVault />
              </motion.div>
            )}

            {activeView === 'admin' && user.role === 'admin' && (
              <motion.div
                key="admin"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <AdminPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
