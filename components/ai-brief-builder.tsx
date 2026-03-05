"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Sparkles, ArrowRight, Check, Loader2, Code2, Layers, DollarSign, RotateCcw } from 'lucide-react'
import { GlassCard } from './glass-card'

interface GeneratedBrief {
  title: string
  stack: string[]
  milestones: { name: string; pay: string }[]
  budget: string
}

// Simulated AI brief generation based on input keywords
function generateBriefFromInput(input: string): GeneratedBrief {
  const lower = input.toLowerCase()

  if (lower.includes('chatbot') || lower.includes('support') || lower.includes('customer')) {
    return {
      title: 'Autonomous Customer Support Agent',
      stack: ['LangChain', 'OpenAI GPT-4o', 'Vector DB', 'FastAPI'],
      milestones: [
        { name: 'Architecture Design', pay: '20%' },
        { name: 'MVP Integration', pay: '50%' },
        { name: 'Final Optimization', pay: '30%' },
      ],
      budget: '$2,500 - $4,000',
    }
  }

  if (lower.includes('vision') || lower.includes('image') || lower.includes('detect') || lower.includes('camera')) {
    return {
      title: 'Real-Time Visual Inspection Pipeline',
      stack: ['YOLOv9', 'TensorRT', 'OpenCV', 'Edge Runtime'],
      milestones: [
        { name: 'Model Selection & Dataset', pay: '15%' },
        { name: 'Training & Evaluation', pay: '40%' },
        { name: 'Edge Deployment', pay: '30%' },
        { name: 'Monitoring Dashboard', pay: '15%' },
      ],
      budget: '$8,000 - $14,000',
    }
  }

  if (lower.includes('rag') || lower.includes('document') || lower.includes('search') || lower.includes('retrieval')) {
    return {
      title: 'Enterprise RAG Document Intelligence',
      stack: ['LangChain', 'Pinecone', 'OpenAI Embeddings', 'Next.js'],
      milestones: [
        { name: 'Data Ingestion Pipeline', pay: '25%' },
        { name: 'Retrieval Engine', pay: '35%' },
        { name: 'UI & Integration', pay: '25%' },
        { name: 'Testing & Optimization', pay: '15%' },
      ],
      budget: '$12,000 - $20,000',
    }
  }

  if (lower.includes('pipeline') || lower.includes('data') || lower.includes('etl') || lower.includes('stream')) {
    return {
      title: 'Scalable Data Processing Pipeline',
      stack: ['Apache Kafka', 'Spark', 'dbt', 'Snowflake'],
      milestones: [
        { name: 'Architecture & Schema', pay: '20%' },
        { name: 'Pipeline Development', pay: '45%' },
        { name: 'Testing & Deployment', pay: '35%' },
      ],
      budget: '$6,000 - $12,000',
    }
  }

  // Default fallback
  return {
    title: 'AI-Powered Automation System',
    stack: ['Python', 'FastAPI', 'OpenAI GPT-4o', 'PostgreSQL'],
    milestones: [
      { name: 'Requirements & Architecture', pay: '15%' },
      { name: 'Core Development', pay: '45%' },
      { name: 'Integration & Testing', pay: '25%' },
      { name: 'Deployment & Handoff', pay: '15%' },
    ],
    budget: '$3,000 - $7,000',
  }
}

interface AIBriefBuilderProps {
  onPostToMarketplace?: (brief: GeneratedBrief) => void
}

export function AIBriefBuilder({ onPostToMarketplace }: AIBriefBuilderProps) {
  const [input, setInput] = useState('')
  const [isStructuring, setIsStructuring] = useState(false)
  const [finalBrief, setFinalBrief] = useState<GeneratedBrief | null>(null)
  const [posted, setPosted] = useState(false)

  const generateBrief = () => {
    if (!input.trim()) return
    setIsStructuring(true)
    setTimeout(() => {
      const brief = generateBriefFromInput(input)
      setFinalBrief(brief)
      setIsStructuring(false)
    }, 2500)
  }

  const handlePost = () => {
    if (finalBrief) {
      onPostToMarketplace?.(finalBrief)
      setPosted(true)
      setTimeout(() => setPosted(false), 3000)
    }
  }

  const handleReset = () => {
    setFinalBrief(null)
    setInput('')
    setPosted(false)
  }

  return (
    <GlassCard className="relative overflow-hidden">
      {/* Subtle accent glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[rgba(0,163,255,0.06)] blur-3xl" />

      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.12)]">
          <Zap className="h-4.5 w-4.5 text-[#00A3FF]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#e0e0e0]">AI Project Architect</h3>
          <p className="text-xs text-[#666666]">Describe your goal, get a structured brief</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!finalBrief ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-4"
          >
            {/* Textarea */}
            <div className="relative">
              <textarea
                className="w-full resize-none rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.4)] p-4 pr-10 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none transition-colors focus:border-[rgba(0,163,255,0.3)] focus:bg-[rgba(0,0,0,0.5)]"
                placeholder="Describe your goal in plain English (e.g., 'I want a bot that reads my emails and updates my CRM')..."
                rows={4}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.metaKey) generateBrief()
                }}
              />
              <Sparkles className="absolute right-3 top-3 h-4 w-4 text-[#444444]" />
            </div>

            {/* Generate button */}
            <button
              onClick={generateBrief}
              disabled={!input.trim() || isStructuring}
              className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.1)] py-3.5 text-sm font-semibold text-[#00A3FF] transition-all hover:bg-[rgba(0,163,255,0.18)] hover:shadow-[0_0_20px_rgba(0,163,255,0.15)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isStructuring ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>AI is structuring...</span>
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 transition-transform group-hover:scale-110" />
                  <span>Generate Technical Brief</span>
                </>
              )}
            </button>

            {/* Hint */}
            {!isStructuring && (
              <p className="text-center text-[10px] text-[#555555]">
                {'Press '}
                <kbd className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-1.5 py-0.5 font-mono text-[#888888]">
                  {'Cmd + Enter'}
                </kbd>
                {' to generate'}
              </p>
            )}

            {/* Processing indicator */}
            {isStructuring && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3 rounded-xl border border-[rgba(255,255,255,0.04)] bg-[rgba(0,0,0,0.3)] p-4"
              >
                {['Parsing intent...', 'Identifying tech stack...', 'Structuring milestones...'].map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.7 }}
                    className="flex items-center gap-2 text-xs"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.7 + 0.3 }}
                    >
                      <Check className="h-3 w-3 text-[#00FF94]" />
                    </motion.div>
                    <span className="text-[#888888]">{step}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-4"
          >
            {/* Generated Title */}
            <div className="rounded-xl border border-[rgba(0,163,255,0.2)] bg-[rgba(0,163,255,0.06)] p-4">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[#00A3FF]">Generated Title</p>
              <p className="text-base font-bold text-[#e0e0e0]">{finalBrief.title}</p>
            </div>

            {/* Tech Stack */}
            <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.3)] p-4">
              <div className="mb-3 flex items-center gap-2">
                <Code2 className="h-3.5 w-3.5 text-[#00A3FF]" />
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#888888]">Recommended Stack</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {finalBrief.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[rgba(0,163,255,0.15)] bg-[rgba(0,163,255,0.08)] px-2.5 py-1 text-xs text-[#00A3FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.3)] p-4">
              <div className="mb-3 flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[#00FF94]" />
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#888888]">Payment Milestones</p>
              </div>
              <div className="flex flex-col gap-2">
                {finalBrief.milestones.map((m, i) => (
                  <motion.div
                    key={m.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between rounded-lg border border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)] px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[rgba(0,255,148,0.1)] text-[10px] font-bold text-[#00FF94]">
                        {i + 1}
                      </span>
                      <span className="text-xs text-[#cccccc]">{m.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#00FF94]">{m.pay} Release</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="flex items-center gap-3 rounded-xl border border-[rgba(0,255,148,0.15)] bg-[rgba(0,255,148,0.04)] p-4">
              <DollarSign className="h-4 w-4 text-[#00FF94]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#888888]">Estimated Budget</p>
                <p className="text-lg font-bold text-[#00FF94]">{finalBrief.budget}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] py-3 text-xs font-medium text-[#888888] transition-all hover:bg-[rgba(255,255,255,0.06)] hover:text-[#e0e0e0]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Start Over
              </button>
              <button
                onClick={handlePost}
                disabled={posted}
                className="flex flex-[2] items-center justify-center gap-2 rounded-xl border border-[rgba(0,255,148,0.3)] bg-[rgba(0,255,148,0.1)] py-3 text-xs font-semibold text-[#00FF94] transition-all hover:bg-[rgba(0,255,148,0.18)] hover:shadow-[0_0_20px_rgba(0,255,148,0.15)] disabled:opacity-60"
              >
                {posted ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Posted to Marketplace
                  </>
                ) : (
                  <>
                    <ArrowRight className="h-3.5 w-3.5" />
                    {'Post to Marketplace & Fund Vault'}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
