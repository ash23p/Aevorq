"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { Activity, Zap, Clock, Target, Circle } from 'lucide-react'

export function HeartbeatChart() {
  const [sessionTime, setSessionTime] = useState(0)
  const [velocity, setVelocity] = useState(87)
  const [milestoneProgress, setMilestoneProgress] = useState(68)
  const [isActive, setIsActive] = useState(true)
  const [pulseData, setPulseData] = useState<number[]>([])
  const svgRef = useRef<SVGSVGElement>(null)
  const pulseControls = useAnimation()

  // Simulated session timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Simulated activity detection & velocity fluctuation
  useEffect(() => {
    const activityInterval = setInterval(() => {
      // Random activity detection
      setIsActive(Math.random() > 0.2)
      
      // Fluctuate velocity slightly
      setVelocity(prev => {
        const delta = Math.floor(Math.random() * 7) - 3
        return Math.max(60, Math.min(100, prev + delta))
      })

      // Slowly progress milestone
      setMilestoneProgress(prev => {
        if (prev >= 100) return 68
        return prev + Math.random() * 0.5
      })
    }, 2000)
    return () => clearInterval(activityInterval)
  }, [])

  // Generate continuous pulse wave data
  useEffect(() => {
    const generatePulsePoint = (index: number, time: number): number => {
      // Create a heartbeat-like pattern
      const cycle = (time + index * 0.15) % 1
      if (cycle < 0.1) {
        return 50 - cycle * 200 // P wave up
      } else if (cycle < 0.15) {
        return 30 + (cycle - 0.1) * 400 // P wave down + start Q
      } else if (cycle < 0.2) {
        return 50 - (cycle - 0.15) * 600 // Q dip
      } else if (cycle < 0.3) {
        return 20 + (cycle - 0.2) * 800 // R spike up
      } else if (cycle < 0.35) {
        return 100 - (cycle - 0.3) * 1200 // R spike down
      } else if (cycle < 0.4) {
        return 40 + (cycle - 0.35) * 200 // S recovery
      } else if (cycle < 0.6) {
        return 50 + Math.sin((cycle - 0.4) * Math.PI) * 15 // T wave
      } else {
        return 50 // Baseline
      }
    }

    let time = 0
    const interval = setInterval(() => {
      time += 0.02
      const newData = Array.from({ length: 60 }, (_, i) => generatePulsePoint(i, time))
      setPulseData(newData)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  // Pulse animation for live indicator
  useEffect(() => {
    if (isActive) {
      pulseControls.start({
        scale: [1, 1.3, 1],
        opacity: [1, 0.6, 1],
        transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
      })
    } else {
      pulseControls.stop()
      pulseControls.set({ scale: 1, opacity: 0.5 })
    }
  }, [isActive, pulseControls])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Generate SVG path from pulse data
  const generatePath = () => {
    if (pulseData.length === 0) return ''
    const width = 400
    const height = 80
    const stepX = width / (pulseData.length - 1)
    
    return pulseData.map((y, i) => {
      const x = i * stepX
      const scaledY = height - (y / 100) * height
      return `${i === 0 ? 'M' : 'L'} ${x} ${scaledY}`
    }).join(' ')
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 backdrop-blur-xl">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.15)]">
            <Activity className="h-4.5 w-4.5 text-[#00A3FF]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#e0e0e0]">Project Heartbeat</h3>
            <p className="text-xs text-[#888888]">Real-time activity monitor</p>
          </div>
        </div>

        {/* Live Status Indicator */}
        <div className="flex items-center gap-2">
          <motion.div
            animate={pulseControls}
            className="relative"
          >
            <Circle 
              className={`h-3 w-3 ${isActive ? 'text-[#00FF94]' : 'text-[#888888]'}`}
              fill={isActive ? '#00FF94' : '#888888'}
            />
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full bg-[#00FF94]"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </motion.div>
          <span className={`text-xs font-medium ${isActive ? 'text-[#00FF94]' : 'text-[#888888]'}`}>
            {isActive ? 'Live' : 'Idle'}
          </span>
        </div>
      </div>

      {/* Pulse Wave SVG */}
      <div className="relative mb-5 h-24 overflow-hidden rounded-xl border border-white/5 bg-[rgba(0,0,0,0.3)]">
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0 border-t border-white/10"
              style={{ top: `${(i + 1) * 20}%` }}
            />
          ))}
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 400 80"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="pulseGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00A3FF" stopOpacity="0" />
              <stop offset="20%" stopColor="#00A3FF" stopOpacity="1" />
              <stop offset="80%" stopColor="#00FF94" stopOpacity="1" />
              <stop offset="100%" stopColor="#00FF94" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="pulseFillGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00A3FF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00A3FF" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Pulse line with glow */}
          <motion.path
            d={generatePath()}
            fill="none"
            stroke="url(#pulseGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Trailing dot at end of line */}
          {pulseData.length > 0 && (
            <motion.circle
              cx={400}
              cy={80 - (pulseData[pulseData.length - 1] / 100) * 80}
              r="4"
              fill="#00FF94"
              filter="url(#glow)"
              animate={{
                r: [4, 6, 4],
                opacity: [1, 0.8, 1]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          )}
        </svg>

        {/* Scan line effect */}
        <motion.div
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#00FF94] to-transparent opacity-60"
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Developer Velocity */}
        <div className="rounded-xl border border-white/5 bg-[rgba(0,0,0,0.2)] p-3">
          <div className="mb-2 flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 text-[#00A3FF]" />
            <span className="text-xs text-[#888888]">Developer Velocity</span>
          </div>
          <div className="flex items-baseline gap-1">
            <motion.span
              key={velocity}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold text-[#e0e0e0]"
            >
              {velocity}
            </motion.span>
            <span className="text-xs text-[#888888]">%</span>
          </div>
          {/* Mini velocity bar */}
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-[rgba(255,255,255,0.1)]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00A3FF] to-[#00A3FF]"
              initial={{ width: 0 }}
              animate={{ width: `${velocity}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Active Session Time */}
        <div className="rounded-xl border border-white/5 bg-[rgba(0,0,0,0.2)] p-3">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#00A3FF]" />
            <span className="text-xs text-[#888888]">Session Time</span>
          </div>
          <motion.span
            key={sessionTime}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            className="font-mono text-2xl font-bold text-[#e0e0e0]"
          >
            {formatTime(sessionTime)}
          </motion.span>
          <div className="mt-2 flex items-center gap-1.5">
            <div className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-[#00FF94]' : 'bg-[#888888]'}`} />
            <span className="text-xs text-[#888888]">{isActive ? 'Recording' : 'Paused'}</span>
          </div>
        </div>

        {/* Milestone Progress */}
        <div className="rounded-xl border border-white/5 bg-[rgba(0,0,0,0.2)] p-3">
          <div className="mb-2 flex items-center gap-2">
            <Target className="h-3.5 w-3.5 text-[#00FF94]" />
            <span className="text-xs text-[#888888]">Milestone Progress</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-[#00FF94]">
              {Math.floor(milestoneProgress)}
            </span>
            <span className="text-xs text-[#888888]">%</span>
          </div>
          {/* Neon mint progress bar */}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[rgba(0,255,148,0.15)]">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00FF94, #00FF94)',
                boxShadow: '0 0 10px rgba(0,255,148,0.5), 0 0 20px rgba(0,255,148,0.3)'
              }}
              initial={{ width: 0 }}
              animate={{ width: `${milestoneProgress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
