"use client"

import { motion } from 'framer-motion'
import { DollarSign, GitCommit, Clock } from 'lucide-react'
import { PulseMatch } from './pulse-match'
import { GlassCard } from './glass-card'
import type { Project } from '@/lib/store'

interface ProjectCardProps {
  project: Project
  onFundEscrow?: (projectId: string) => void
  onAccept?: (projectId: string) => void
  showMatch?: boolean
}

export function ProjectCard({ project, onFundEscrow, onAccept, showMatch = true }: ProjectCardProps) {
  const statusColors: Record<string, string> = {
    open: '#00A3FF',
    'in-progress': '#00FF94',
    completed: '#00FF94',
    disputed: '#ff4444',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      <GlassCard className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: statusColors[project.status] }}
              />
              <span className="text-xs uppercase tracking-wider" style={{ color: statusColors[project.status] }}>
                {project.status}
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#e0e0e0]">{project.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#888888]">{project.description}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 text-sm text-[#00FF94]">
                <DollarSign className="h-3.5 w-3.5" />
                {project.budget.toLocaleString()}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#888888]">
                <GitCommit className="h-3.5 w-3.5" />
                {project.commits} commits
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#888888]">
                <Clock className="h-3.5 w-3.5" />
                {project.createdAt}
              </span>
            </div>
          </div>

          {showMatch && project.matchScore && project.matchInsight && (
            <PulseMatch score={project.matchScore} insight={project.matchInsight} />
          )}
        </div>

        {/* Actions */}
        {project.status === 'open' && (
          <div className="flex items-center gap-2 border-t border-[rgba(255,255,255,0.06)] pt-4">
            {!project.escrowFunded && onFundEscrow && (
              <button
                onClick={() => onFundEscrow(project.id)}
                className="rounded-xl border border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.08)] px-4 py-2 text-sm text-[#00A3FF] transition-all hover:bg-[rgba(0,163,255,0.15)]"
              >
                Fund Escrow
              </button>
            )}
            {project.escrowFunded && onAccept && (
              <button
                onClick={() => onAccept(project.id)}
                className="rounded-xl bg-[#00A3FF] px-4 py-2 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
              >
                Accept Project
              </button>
            )}
            {project.escrowFunded && (
              <span className="flex items-center gap-1.5 text-xs text-[#00FF94]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00FF94]" />
                Escrow Funded
              </span>
            )}
          </div>
        )}
      </GlassCard>
    </motion.div>
  )
}
