"use client"

import { motion } from 'framer-motion'
import { Zap, Info } from 'lucide-react'
import { useState } from 'react'

interface PulseMatchProps {
  score: number
  insight: string
}

export function PulseMatch({ score, insight }: PulseMatchProps) {
  const [showInsight, setShowInsight] = useState(false)
  const circumference = 2 * Math.PI * 42
  const dashOffset = circumference - (score / 100) * circumference
  const color = score >= 85 ? '#00FF94' : score >= 60 ? '#00A3FF' : '#888888'

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Glow behind */}
        <div
          className="absolute inset-0 rounded-full opacity-30 blur-xl"
          style={{ background: `radial-gradient(circle, ${color}, transparent)` }}
        />
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
        </svg>
        <div className="relative flex flex-col items-center">
          <span className="text-2xl font-bold" style={{ color }}>
            {score}
          </span>
          <span className="text-[10px] text-[#888888]">MATCH</span>
        </div>
      </div>

      {/* Insight toggle */}
      <button
        onClick={() => setShowInsight(!showInsight)}
        className="flex items-center gap-1.5 text-xs text-[#888888] transition-colors hover:text-[#00A3FF]"
      >
        <Info className="h-3 w-3" />
        Match Insight
      </button>

      {showInsight && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-card rounded-xl p-3"
        >
          <div className="flex items-start gap-2">
            <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A3FF]" />
            <p className="text-xs leading-relaxed text-[#888888]">{insight}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}
