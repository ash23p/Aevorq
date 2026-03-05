"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Scale, Brain, Activity, Clock, GitCommit, CheckCircle, Users, Sparkles, X } from 'lucide-react'
import { GlassCard } from './glass-card'
import type { Project } from '@/lib/store'

interface AIArbiterProps {
  project: Project
  onAccept: (creatorPercent: number, clientPercent: number) => void
  onRequestHuman: () => void
  onClose: () => void
}

// Simulated heartbeat data for the project
function generateHeartbeatData(project: Project) {
  const baseVelocity = Math.min(95, 40 + project.commits * 3)
  const sessionHours = Math.floor(8 + Math.random() * 40)
  const milestoneProgress = Math.min(100, Math.floor(20 + project.commits * 4))
  
  return {
    developerVelocity: baseVelocity + Math.floor(Math.random() * 10),
    activeSessionTime: `${sessionHours}h ${Math.floor(Math.random() * 59)}m`,
    sessionHours,
    milestoneProgress,
    commits: project.commits,
    lastActivity: '2h ago',
  }
}

// AI reasoning based on heartbeat data
function generateAIReasoning(heartbeat: ReturnType<typeof generateHeartbeatData>, creatorPercent: number) {
  const reasons: string[] = []
  
  if (heartbeat.developerVelocity >= 75) {
    reasons.push(`Developer maintained high velocity (${heartbeat.developerVelocity}%) throughout the project, indicating consistent effort and engagement.`)
  } else if (heartbeat.developerVelocity >= 50) {
    reasons.push(`Developer showed moderate velocity (${heartbeat.developerVelocity}%), with some periods of reduced activity detected.`)
  } else {
    reasons.push(`Developer velocity was below expectations (${heartbeat.developerVelocity}%), suggesting potential blockers or reduced commitment.`)
  }
  
  if (heartbeat.commits >= 10) {
    reasons.push(`${heartbeat.commits} commits recorded, demonstrating substantial code contribution and iterative progress.`)
  } else if (heartbeat.commits >= 5) {
    reasons.push(`${heartbeat.commits} commits on record. Moderate development activity detected.`)
  } else {
    reasons.push(`Only ${heartbeat.commits} commits recorded, indicating limited development activity.`)
  }
  
  if (heartbeat.milestoneProgress >= 70) {
    reasons.push(`Milestone completion at ${heartbeat.milestoneProgress}% shows significant deliverables were achieved.`)
  } else if (heartbeat.milestoneProgress >= 40) {
    reasons.push(`Milestone progress reached ${heartbeat.milestoneProgress}%, partial deliverables completed.`)
  } else {
    reasons.push(`Milestone progress at ${heartbeat.milestoneProgress}% indicates early-stage work with limited deliverables.`)
  }
  
  reasons.push(`Based on Heartbeat Data analysis, AI Arbiter recommends a ${creatorPercent}% / ${100 - creatorPercent}% split favoring the party with greater demonstrated contribution.`)
  
  return reasons.join('\n\n')
}

export function AIArbiter({ project, onAccept, onRequestHuman, onClose }: AIArbiterProps) {
  const [heartbeat] = useState(() => generateHeartbeatData(project))
  
  // Calculate AI-recommended split based on heartbeat
  const recommendedCreatorPercent = Math.min(90, Math.max(30, 
    Math.round((heartbeat.developerVelocity * 0.4 + heartbeat.milestoneProgress * 0.4 + Math.min(100, heartbeat.commits * 5) * 0.2))
  ))
  
  const [creatorPercent, setCreatorPercent] = useState(recommendedCreatorPercent)
  const [clientPercent, setClientPercent] = useState(100 - recommendedCreatorPercent)
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [showReasoning, setShowReasoning] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false)
      setTimeout(() => setShowReasoning(true), 300)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])
  
  const handleSliderChange = (value: number) => {
    const clamped = Math.max(0, Math.min(100, value))
    setCreatorPercent(clamped)
    setClientPercent(100 - clamped)
  }
  
  const creatorAmount = (project.escrowAmount * creatorPercent / 100) * 0.9 // After platform fee
  const clientAmount = project.escrowAmount * clientPercent / 100
  const platformFee = (project.escrowAmount * creatorPercent / 100) * 0.1
  
  // Glow intensity based on value
  const creatorGlow = creatorPercent > 50 ? 1 : creatorPercent / 50
  const clientGlow = clientPercent > 50 ? 1 : clientPercent / 50

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.8)] p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-2xl"
      >
        <GlassCard className="relative border border-[rgba(255,255,255,0.1)] backdrop-blur-xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-2 text-[#888888] transition-colors hover:bg-[rgba(255,255,255,0.05)] hover:text-[#e0e0e0]"
          >
            <X className="h-5 w-5" />
          </button>
          
          {/* Header */}
          <div className="mb-6 flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,255,148,0.2))',
                boxShadow: '0 0 30px rgba(0,163,255,0.2)',
              }}
            >
              <Scale className="h-7 w-7 text-[#00A3FF]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e0e0e0]">AI Arbiter</h2>
              <p className="text-sm text-[#888888]">Dispute Resolution for: {project.title}</p>
            </div>
          </div>
          
          {/* Analyzing state */}
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 py-12"
              >
                <motion.div
                  className="relative h-20 w-20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Brain className="h-20 w-20 text-[#00A3FF]" />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '2px solid #00A3FF' }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
                <p className="text-sm text-[#888888]">Analyzing Heartbeat Data...</p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                {/* Heartbeat Data Summary */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,163,255,0.05)] p-3">
                    <div className="mb-1 flex items-center gap-2">
                      <Activity className="h-4 w-4 text-[#00A3FF]" />
                      <span className="text-xs text-[#888888]">Dev Velocity</span>
                    </div>
                    <p className="text-lg font-bold text-[#00A3FF]">{heartbeat.developerVelocity}%</p>
                  </div>
                  <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,255,148,0.05)] p-3">
                    <div className="mb-1 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#00FF94]" />
                      <span className="text-xs text-[#888888]">Session Time</span>
                    </div>
                    <p className="text-lg font-bold text-[#00FF94]">{heartbeat.activeSessionTime}</p>
                  </div>
                  <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] p-3">
                    <div className="mb-1 flex items-center gap-2">
                      <GitCommit className="h-4 w-4 text-[#e0e0e0]" />
                      <span className="text-xs text-[#888888]">Commits</span>
                    </div>
                    <p className="text-lg font-bold text-[#e0e0e0]">{heartbeat.commits}</p>
                  </div>
                </div>
                
                {/* Dual-handle slider visualization */}
                <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(5,5,5,0.5)] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#e0e0e0]">Proposed Fund Split</span>
                    <span className="text-xs text-[#888888]">AI Recommended: {recommendedCreatorPercent}% Creator</span>
                  </div>
                  
                  {/* Amount displays with glow */}
                  <div className="mb-6 flex items-end justify-between">
                    <div className="text-center">
                      <p className="mb-1 text-xs text-[#888888]">Creator Receives</p>
                      <motion.p
                        className="text-3xl font-bold"
                        style={{
                          color: '#00FF94',
                          textShadow: `0 0 ${20 * creatorGlow}px rgba(0,255,148,${0.5 * creatorGlow})`,
                        }}
                        animate={{
                          textShadow: [
                            `0 0 ${15 * creatorGlow}px rgba(0,255,148,${0.3 * creatorGlow})`,
                            `0 0 ${25 * creatorGlow}px rgba(0,255,148,${0.6 * creatorGlow})`,
                            `0 0 ${15 * creatorGlow}px rgba(0,255,148,${0.3 * creatorGlow})`,
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ${creatorAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </motion.p>
                      <p className="mt-1 text-lg font-semibold text-[#00FF94]">{creatorPercent}%</p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-1">
                      <Sparkles className="h-5 w-5 text-[#888888]" />
                      <span className="text-xs text-[#555555]">Split</span>
                    </div>
                    
                    <div className="text-center">
                      <p className="mb-1 text-xs text-[#888888]">Client Refund</p>
                      <motion.p
                        className="text-3xl font-bold"
                        style={{
                          color: '#00A3FF',
                          textShadow: `0 0 ${20 * clientGlow}px rgba(0,163,255,${0.5 * clientGlow})`,
                        }}
                        animate={{
                          textShadow: [
                            `0 0 ${15 * clientGlow}px rgba(0,163,255,${0.3 * clientGlow})`,
                            `0 0 ${25 * clientGlow}px rgba(0,163,255,${0.6 * clientGlow})`,
                            `0 0 ${15 * clientGlow}px rgba(0,163,255,${0.3 * clientGlow})`,
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ${clientAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </motion.p>
                      <p className="mt-1 text-lg font-semibold text-[#00A3FF]">{clientPercent}%</p>
                    </div>
                  </div>
                  
                  {/* Custom slider */}
                  <div className="relative mb-4 h-3 rounded-full bg-[rgba(255,255,255,0.1)]">
                    {/* Fill gradient */}
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{
                        width: `${creatorPercent}%`,
                        background: 'linear-gradient(90deg, #00FF94, rgba(0,255,148,0.5))',
                        boxShadow: '0 0 15px rgba(0,255,148,0.4)',
                      }}
                      layout
                    />
                    {/* Handle */}
                    <motion.div
                      className="absolute top-1/2 h-6 w-6 -translate-y-1/2 cursor-grab rounded-full border-2 border-[#00FF94] bg-[#050505] active:cursor-grabbing"
                      style={{
                        left: `calc(${creatorPercent}% - 12px)`,
                        boxShadow: '0 0 15px rgba(0,255,148,0.5)',
                      }}
                      layout
                    />
                    {/* Invisible range input for interaction */}
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={creatorPercent}
                      onChange={(e) => handleSliderChange(Number(e.target.value))}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>
                  
                  {/* Platform fee note */}
                  <p className="text-center text-xs text-[#555555]">
                    Platform fee (10%): ${platformFee.toLocaleString(undefined, { maximumFractionDigits: 0 })} from creator portion
                  </p>
                </div>
                
                {/* AI Reasoning Box */}
                <AnimatePresence>
                  {showReasoning && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="overflow-hidden rounded-xl border border-[rgba(0,163,255,0.2)] bg-[rgba(0,163,255,0.05)] p-4"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <Brain className="h-4 w-4 text-[#00A3FF]" />
                        <span className="text-sm font-semibold text-[#e0e0e0]">AI Reasoning (Based on Heartbeat Data)</span>
                      </div>
                      <div className="space-y-3 text-xs leading-relaxed text-[#888888]">
                        {generateAIReasoning(heartbeat, creatorPercent).split('\n\n').map((paragraph, i) => (
                          <motion.p
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                          >
                            {paragraph}
                          </motion.p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    onClick={() => onAccept(creatorPercent, clientPercent)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl py-4 text-base font-semibold text-[#050505] transition-all"
                    style={{
                      background: 'linear-gradient(135deg, #00FF94, #00CC77)',
                      boxShadow: '0 0 25px rgba(0,255,148,0.3)',
                    }}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 35px rgba(0,255,148,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CheckCircle className="h-5 w-5" />
                    Accept AI Proposal
                  </motion.button>
                  
                  <motion.button
                    onClick={onRequestHuman}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] py-4 text-base font-semibold text-[#e0e0e0] transition-all hover:border-[rgba(0,163,255,0.3)] hover:bg-[rgba(0,163,255,0.1)]"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Users className="h-5 w-5" />
                    Request Human Oversight
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
