"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Unlock, DollarSign, ArrowRight, Scale, Sparkles, AlertTriangle } from 'lucide-react'
import { GlassCard } from './glass-card'
import { AIArbiter } from './ai-arbiter'
import { useAevora } from '@/hooks/use-aevora'

export function SmartVault() {
  const { state, update } = useAevora()
  const [releasingProject, setReleasingProject] = useState<string | null>(null)
  const [showArbiter, setShowArbiter] = useState<string | null>(null)
  const [humanOversightRequested, setHumanOversightRequested] = useState<string | null>(null)
  const [orbAnimation, setOrbAnimation] = useState<{ projectId: string; phase: 'animating' | 'done' } | null>(null)

  const fundedProjects = state.projects.filter(p => p.escrowFunded && p.status === 'in-progress')
  const completedTransactions = state.transactions

  const handleReleaseFunds = (projectId: string) => {
    const project = state.projects.find(p => p.id === projectId)
    if (!project || state.vaultFrozen) return

    setReleasingProject(projectId)
    setOrbAnimation({ projectId, phase: 'animating' })

    setTimeout(() => {
      const freelancerAmount = project.escrowAmount * 0.9
      const adminFee = project.escrowAmount * 0.1

      const newTransaction = {
        id: 'tx-' + Date.now(),
        projectId,
        amount: project.escrowAmount,
        type: 'release' as const,
        freelancerAmount,
        adminFee,
        timestamp: new Date().toISOString(),
      }

      const updatedProjects = state.projects.map(p =>
        p.id === projectId ? { ...p, status: 'completed' as const } : p
      )

      update({
        projects: updatedProjects,
        transactions: [...state.transactions, newTransaction],
        totalEarnings: state.totalEarnings + freelancerAmount,
        adminTreasury: state.adminTreasury + adminFee,
      })

      setOrbAnimation({ projectId, phase: 'done' })
      setTimeout(() => {
        setReleasingProject(null)
        setOrbAnimation(null)
      }, 1500)
    }, 2000)
  }

  const handleArbiterAccept = (projectId: string, creatorPercent: number) => {
    const project = state.projects.find(p => p.id === projectId)
    if (!project || state.vaultFrozen) return

    const freelancerAmount = (project.escrowAmount * creatorPercent) / 100
    const adminFee = freelancerAmount * 0.1
    const actualFreelancer = freelancerAmount - adminFee

    const newTransaction = {
      id: 'tx-' + Date.now(),
      projectId,
      amount: project.escrowAmount,
      type: 'dispute-split' as const,
      freelancerAmount: actualFreelancer,
      adminFee,
      timestamp: new Date().toISOString(),
    }

    const updatedProjects = state.projects.map(p =>
      p.id === projectId ? { ...p, status: 'completed' as const } : p
    )

    update({
      projects: updatedProjects,
      transactions: [...state.transactions, newTransaction],
      totalEarnings: state.totalEarnings + actualFreelancer,
      adminTreasury: state.adminTreasury + adminFee,
    })

    setShowArbiter(null)
  }

  const handleRequestHumanOversight = (projectId: string) => {
    setShowArbiter(null)
    setHumanOversightRequested(projectId)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Vault Header */}
      <GlassCard className="relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-4">
          <div className="relative">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.15), rgba(0,255,148,0.15))',
                boxShadow: state.vaultFrozen
                  ? '0 0 30px rgba(255,68,68,0.2)'
                  : '0 0 30px rgba(0,163,255,0.15)',
              }}
            >
              {state.vaultFrozen ? (
                <Lock className="h-7 w-7 text-[#ff4444]" />
              ) : (
                <Unlock className="h-7 w-7 text-[#00A3FF]" />
              )}
            </div>
            {!state.vaultFrozen && (
              <motion.div
                className="absolute -inset-2 rounded-2xl opacity-40"
                style={{ background: 'linear-gradient(135deg, #00A3FF, #00FF94)' }}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#e0e0e0]">Digital Vault</h2>
            <p className="text-sm text-[#888888]">
              {state.vaultFrozen ? 'Vault is frozen by admin override' : 'Secure escrow for all projects'}
            </p>
          </div>
          {state.vaultFrozen && (
            <div className="ml-auto rounded-xl bg-[rgba(255,68,68,0.1)] px-4 py-2 text-sm text-[#ff4444]">
              FROZEN
            </div>
          )}
        </div>
      </GlassCard>

      {/* Active Escrows */}
      {fundedProjects.length > 0 ? (
        <div>
          <h3 className="mb-4 text-sm font-semibold text-[#e0e0e0]">Active Escrows</h3>
          <div className="flex flex-col gap-4">
            {fundedProjects.map(project => (
              <GlassCard key={project.id} className="relative overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-[#e0e0e0]">{project.title}</h4>
                    <p className="mt-1 text-xs text-[#888888]">{project.commits} commits recorded</p>
                    <div className="mt-2 flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-[#00FF94]" />
                      <span className="text-lg font-bold text-[#00FF94]">
                        ${project.escrowAmount.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#888888]">in escrow</span>
                    </div>
                  </div>

                  {/* Orb animation */}
                  <AnimatePresence>
                    {orbAnimation?.projectId === project.id && orbAnimation.phase === 'animating' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute inset-0 bg-[rgba(5,5,5,0.8)]" />
                        <div className="relative flex items-center gap-8">
                          {/* Large mint orb (90% to freelancer) */}
                          <motion.div
                            className="h-16 w-16 rounded-full"
                            style={{
                              background: 'radial-gradient(circle, #00FF94, rgba(0,255,148,0.3))',
                              boxShadow: '0 0 40px rgba(0,255,148,0.5)',
                            }}
                            initial={{ x: 0, scale: 1 }}
                            animate={{ x: -120, scale: [1, 1.2, 0.8], opacity: [1, 1, 0] }}
                            transition={{ duration: 1.8, ease: 'easeInOut' }}
                          />
                          {/* Small blue orb (10% to admin) */}
                          <motion.div
                            className="h-8 w-8 rounded-full"
                            style={{
                              background: 'radial-gradient(circle, #00A3FF, rgba(0,163,255,0.3))',
                              boxShadow: '0 0 20px rgba(0,163,255,0.5)',
                            }}
                            initial={{ x: 0, scale: 1 }}
                            animate={{ x: 120, scale: [1, 1.1, 0.6], opacity: [1, 1, 0] }}
                            transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.2 }}
                          />
                          {/* Labels */}
                          <motion.p
                            className="absolute -left-28 top-14 text-xs text-[#00FF94]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 1.8 }}
                          >
                            90% Freelancer
                          </motion.p>
                          <motion.p
                            className="absolute -right-20 top-10 text-xs text-[#00A3FF]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 1.8, delay: 0.2 }}
                          >
                            10% Platform
                          </motion.p>
                        </div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-2 border-t border-[rgba(255,255,255,0.06)] pt-4">
                  <button
                    onClick={() => handleReleaseFunds(project.id)}
                    disabled={state.vaultFrozen || releasingProject === project.id}
                    className="flex items-center gap-2 rounded-xl bg-[#00FF94] px-4 py-2 text-sm font-medium text-[#050505] transition-all hover:brightness-110 disabled:opacity-40"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Release Funds
                  </button>
                  <button
                    onClick={() => setShowArbiter(project.id)}
                    disabled={state.vaultFrozen}
                    className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] px-4 py-2 text-sm text-[#888888] transition-all hover:border-[rgba(0,163,255,0.3)] hover:text-[#00A3FF] disabled:opacity-40"
                  >
                    <Scale className="h-3.5 w-3.5" />
                    Raise Dispute
                  </button>
                </div>

                {/* Human Oversight Pending Notice */}
                <AnimatePresence>
                  {humanOversightRequested === project.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="rounded-xl border border-[rgba(255,180,0,0.3)] bg-[rgba(255,180,0,0.08)] p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-[#FFB400]" />
                          <span className="text-sm font-semibold text-[#e0e0e0]">Human Oversight Requested</span>
                        </div>
                        <p className="text-xs text-[#888888]">
                          Your dispute has been escalated to a human mediator. You will be notified within 24-48 hours when a resolution is proposed. Both parties will have the opportunity to provide additional context.
                        </p>
                        <button
                          onClick={() => setHumanOversightRequested(null)}
                          className="mt-3 text-xs text-[#FFB400] underline-offset-2 hover:underline"
                        >
                          Dismiss notice
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            ))}
          </div>
        </div>
      ) : (
        <GlassCard className="flex flex-col items-center gap-3 py-12">
          <Lock className="h-8 w-8 text-[#888888]" />
          <p className="text-sm text-[#888888]">No active escrows</p>
          <p className="text-xs text-[#555555]">Fund a project from the Dashboard to get started</p>
        </GlassCard>
      )}

      {/* Transaction History */}
      {completedTransactions.length > 0 && (
        <div>
          <h3 className="mb-4 text-sm font-semibold text-[#e0e0e0]">Transaction History</h3>
          <div className="flex flex-col gap-2">
            {completedTransactions.map(tx => (
              <GlassCard key={tx.id} className="flex items-center gap-4 py-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: tx.type === 'release'
                      ? 'rgba(0,255,148,0.1)'
                      : 'rgba(0,163,255,0.1)',
                  }}
                >
                  <ArrowRight
                    className="h-4 w-4"
                    style={{
                      color: tx.type === 'release' ? '#00FF94' : '#00A3FF',
                    }}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#e0e0e0]">
                    {tx.type === 'release' ? 'Funds Released' : 'Dispute Settlement'}
                  </p>
                  <p className="text-xs text-[#888888]">
                    Freelancer: ${tx.freelancerAmount.toLocaleString()} | Fee: ${tx.adminFee.toLocaleString()}
                  </p>
                </div>
                <span className="text-sm font-medium text-[#00FF94]">
                  ${tx.amount.toLocaleString()}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* AI Arbiter Modal */}
      <AnimatePresence>
        {showArbiter && (() => {
          const project = state.projects.find(p => p.id === showArbiter)
          if (!project) return null
          return (
            <AIArbiter
              project={project}
              onAccept={(creatorPercent) => handleArbiterAccept(showArbiter, creatorPercent)}
              onRequestHuman={() => handleRequestHumanOversight(showArbiter)}
              onClose={() => setShowArbiter(null)}
            />
          )
        })()}
      </AnimatePresence>
    </div>
  )
}
