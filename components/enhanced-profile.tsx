"use client"

import { motion } from 'framer-motion'
import { Shield, Fingerprint, Cpu, Bot, Sliders } from 'lucide-react'
import type { User } from '@/lib/store'

interface EnhancedProfileProps {
  user: User
  pulseMatchScore?: number
}

const SKILL_BADGES = [
  { id: 'llm', label: 'LLM Architecture', icon: Cpu },
  { id: 'agentic', label: 'Agentic UX', icon: Bot },
  { id: 'finetuning', label: 'Fine-Tuning', icon: Sliders },
]

export function EnhancedProfile({ user, pulseMatchScore = 87 }: EnhancedProfileProps) {
  const circumference = 2 * Math.PI * 38
  const dashOffset = circumference - (pulseMatchScore / 100) * circumference
  const gaugeColor = pulseMatchScore >= 85 ? '#00FF94' : pulseMatchScore >= 60 ? '#00A3FF' : '#888888'

  return (
    <div className="flex flex-col gap-5">
      {/* Biometric Verified Avatar */}
      <div className="flex items-center gap-4">
        <div className="relative">
          {/* Outer pulsing ring */}
          <motion.div
            className="absolute -inset-1.5 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #00FF94, #00A3FF)',
              opacity: 0.6,
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 0.2, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          {/* Inner ring glow */}
          <motion.div
            className="absolute -inset-0.5 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #00FF94, #00A3FF)',
            }}
            animate={{
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          {/* Avatar container */}
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0a0a0a]">
            <span className="text-lg font-bold text-[#00FF94]">{user.avatar}</span>
          </div>
          {/* Verified badge */}
          <motion.div
            className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#050505]"
            style={{
              background: 'linear-gradient(135deg, #00FF94, #00A3FF)',
            }}
            animate={{
              boxShadow: [
                '0 0 8px rgba(0,255,148,0.5)',
                '0 0 16px rgba(0,255,148,0.8)',
                '0 0 8px rgba(0,255,148,0.5)',
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Fingerprint className="h-3 w-3 text-[#050505]" />
          </motion.div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-[#e0e0e0]">{user.name}</p>
            <div className="flex items-center gap-1 rounded-full bg-[rgba(0,255,148,0.1)] px-2 py-0.5">
              <Shield className="h-2.5 w-2.5 text-[#00FF94]" />
              <span className="text-[10px] font-medium text-[#00FF94]">Verified</span>
            </div>
          </div>
          <p className="text-xs capitalize text-[#888888]">{user.role}</p>
        </div>
      </div>

      {/* Skill Proven Section */}
      <div>
        <p className="mb-3 text-xs font-medium text-[#888888]">Skill Proven</p>
        <div className="flex flex-wrap gap-2">
          {SKILL_BADGES.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl px-3 py-2"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.08), rgba(0,255,148,0.08))',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Holographic shimmer effect */}
              <motion.div
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(105deg, transparent 20%, rgba(0,255,148,0.15) 40%, rgba(0,163,255,0.15) 60%, transparent 80%)',
                }}
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              {/* Prism edge effect */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,255,148,0.2) 0%, transparent 50%, rgba(0,163,255,0.2) 100%)',
                }}
              />
              <div className="relative flex items-center gap-2">
                <badge.icon className="h-3.5 w-3.5 text-[#00A3FF]" />
                <span className="text-xs font-medium text-[#e0e0e0]">{badge.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pulse Match Gauge */}
      <div className="rounded-xl border border-white/10 bg-[rgba(255,255,255,0.02)] p-4 backdrop-blur-xl">
        <p className="mb-3 text-xs font-medium text-[#888888]">Pulse Match</p>
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center">
            {/* Glow */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, ${gaugeColor}40, transparent 70%)`,
              }}
              animate={{
                opacity: [0.4, 0.7, 0.4],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            {/* SVG Gauge */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              {/* Background track */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="8"
              />
              {/* Progress arc */}
              <motion.circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke={gaugeColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{
                  filter: `drop-shadow(0 0 10px ${gaugeColor})`,
                }}
              />
            </svg>
            {/* Center number */}
            <motion.div
              className="relative flex flex-col items-center"
              animate={{
                textShadow: [
                  `0 0 10px ${gaugeColor}80`,
                  `0 0 20px ${gaugeColor}`,
                  `0 0 10px ${gaugeColor}80`,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <span className="text-2xl font-bold" style={{ color: gaugeColor }}>
                {pulseMatchScore}
              </span>
              <span className="text-[9px] tracking-wider text-[#888888]">%</span>
            </motion.div>
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium text-[#e0e0e0]">
              {pulseMatchScore >= 85
                ? 'Excellent Match'
                : pulseMatchScore >= 60
                  ? 'Good Match'
                  : 'Learning'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#888888]">
              {pulseMatchScore >= 85
                ? 'Your skills align perfectly with top-tier AI/ML projects on Aevora.'
                : pulseMatchScore >= 60
                  ? 'Strong foundation. Complete more verified projects to boost your score.'
                  : 'Keep building your portfolio to unlock better matches.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
