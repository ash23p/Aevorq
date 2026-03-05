"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Shield, Star, Code, ExternalLink, X } from 'lucide-react'

interface PortfolioProject {
  id: string
  title: string
  description: string
  thumbnail: string
  techStack: string[]
  pulseRating: number
  clientName: string
  clientFeedback: string
  completedAt: string
  earnings: number
  replayAvailable: boolean
}

const SAMPLE_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'pf1',
    title: 'GPT-4 Fine-Tuning Pipeline',
    description: 'Production-grade LLM fine-tuning with custom evaluation metrics and RLHF integration.',
    thumbnail: 'LLM',
    techStack: ['PyTorch', 'Transformers', 'RLHF', 'AWS SageMaker', 'W&B'],
    pulseRating: 4.9,
    clientName: 'NeuralSync Labs',
    clientFeedback: 'Exceptional work. Delivered ahead of schedule with comprehensive documentation.',
    completedAt: '2026-01-15',
    earnings: 12000,
    replayAvailable: true,
  },
  {
    id: 'pf2',
    title: 'Autonomous Drone Inspection',
    description: 'Real-time defect detection using computer vision deployed on edge devices.',
    thumbnail: 'CV',
    techStack: ['YOLOv9', 'TensorRT', 'OpenCV', 'NVIDIA Jetson', 'Python'],
    pulseRating: 4.8,
    clientName: 'SkyNet Ops',
    clientFeedback: 'Incredible edge deployment performance. Sub-50ms inference achieved.',
    completedAt: '2026-02-28',
    earnings: 18000,
    replayAvailable: true,
  },
  {
    id: 'pf3',
    title: 'RAG System for Legal Docs',
    description: 'Multi-modal retrieval system processing 500K+ legal documents with semantic search.',
    thumbnail: 'RAG',
    techStack: ['LangChain', 'Pinecone', 'OpenAI', 'FastAPI', 'PostgreSQL'],
    pulseRating: 4.7,
    clientName: 'Lexis.ai',
    clientFeedback: 'Outstanding architecture. Sub-200ms retrieval latency exceeded expectations.',
    completedAt: '2026-02-10',
    earnings: 15000,
    replayAvailable: true,
  },
  {
    id: 'pf4',
    title: 'ML Platform Migration',
    description: 'Kubernetes-based ML platform with automated training, versioning, and A/B testing.',
    thumbnail: 'MLOps',
    techStack: ['Kubernetes', 'MLflow', 'Kubeflow', 'Docker', 'Terraform'],
    pulseRating: 5.0,
    clientName: 'ScaleForge',
    clientFeedback: 'Seamless migration with zero downtime. Best MLOps engineer we have worked with.',
    completedAt: '2026-02-15',
    earnings: 12000,
    replayAvailable: false,
  },
  {
    id: 'pf5',
    title: 'Chatbot Sentiment Analyzer',
    description: 'Real-time sentiment analysis pipeline for customer support conversations.',
    thumbnail: 'NLP',
    techStack: ['BERT', 'FastAPI', 'Redis', 'Kafka', 'React'],
    pulseRating: 4.6,
    clientName: 'DataWave',
    clientFeedback: 'Great attention to detail. The real-time dashboard was a nice bonus.',
    completedAt: '2025-12-20',
    earnings: 8500,
    replayAvailable: true,
  },
  {
    id: 'pf6',
    title: 'AI Agent Workflow Engine',
    description: 'Autonomous AI agents handling complex multi-step business workflows.',
    thumbnail: 'Agent',
    techStack: ['LangGraph', 'OpenAI', 'Tool Calling', 'PostgreSQL', 'Next.js'],
    pulseRating: 4.9,
    clientName: 'AgentForge',
    clientFeedback: 'Revolutionary architecture. The guardrails system is production-ready.',
    completedAt: '2026-03-01',
    earnings: 14000,
    replayAvailable: true,
  },
]

// Staggered animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
}

function HolographicBadge() {
  return (
    <motion.div
      className="absolute -right-1 -top-1 z-10"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', delay: 0.3 }}
    >
      <div className="relative">
        {/* Holographic glow */}
        <motion.div
          className="absolute inset-0 rounded-full blur-md"
          style={{
            background: 'linear-gradient(135deg, #00A3FF, #00FF94, #00A3FF)',
            backgroundSize: '200% 200%',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        {/* Badge */}
        <div
          className="relative flex h-8 w-8 items-center justify-center rounded-full"
          style={{
            background: 'linear-gradient(135deg, rgba(0,163,255,0.9), rgba(0,255,148,0.9))',
            boxShadow: '0 0 20px rgba(0,255,148,0.4)',
          }}
        >
          <Shield className="h-4 w-4 text-[#050505]" />
        </div>
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
            backgroundSize: '200% 200%',
          }}
          animate={{
            backgroundPosition: ['-100% -100%', '200% 200%'],
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        />
      </div>
    </motion.div>
  )
}

function LiveReplayModal({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  const [progress, setProgress] = useState(0)

  // Simulate replay progress
  useState(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          return 100
        }
        return p + 2
      })
    }, 100)
    return () => clearInterval(interval)
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.9)] p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#0a0a0a]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(0,163,255,0.15)]">
              <Play className="h-4 w-4 text-[#00A3FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#e0e0e0]">Live Replay: {project.title}</h3>
              <p className="text-xs text-[#888888]">Development session recording</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#888888] transition-colors hover:bg-[rgba(255,255,255,0.05)] hover:text-[#e0e0e0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Replay area - simulated terminal */}
        <div className="aspect-video bg-[#050505] p-6">
          <div className="h-full overflow-hidden rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#0a0a0a] p-4 font-mono text-xs">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
              <span className="ml-2 text-[#888888]">development-session.log</span>
            </div>
            <div className="space-y-1 text-[#888888]">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 5 ? 1 : 0 }}
                className="text-[#00FF94]"
              >
                {'>'} Initializing project environment...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 15 ? 1 : 0 }}
              >
                {'>'} Installing dependencies: {project.techStack.slice(0, 3).join(', ')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 25 ? 1 : 0 }}
                className="text-[#00A3FF]"
              >
                {'>'} [COMMIT] feat: initial project structure
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 40 ? 1 : 0 }}
              >
                {'>'} Building core modules...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 55 ? 1 : 0 }}
                className="text-[#00A3FF]"
              >
                {'>'} [COMMIT] feat: implement main functionality
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 70 ? 1 : 0 }}
              >
                {'>'} Running tests... 24/24 passed
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 85 ? 1 : 0 }}
                className="text-[#00A3FF]"
              >
                {'>'} [COMMIT] chore: final optimizations
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 95 ? 1 : 0 }}
                className="text-[#00FF94]"
              >
                {'>'} Project completed successfully!
              </motion.p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-[#888888]">Replay Progress</span>
            <span className="text-[#00A3FF]">{progress}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00A3FF] to-[#00FF94]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function PortfolioCard({ project, index }: { project: PortfolioProject; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [showReplay, setShowReplay] = useState(false)

  const categoryColors: Record<string, string> = {
    LLM: '#00A3FF',
    CV: '#00FF94',
    RAG: '#FF6B6B',
    MLOps: '#FFB400',
    NLP: '#A855F7',
    Agent: '#00D4FF',
  }

  const accentColor = categoryColors[project.thumbnail] || '#00A3FF'

  return (
    <>
      <motion.div
        variants={itemVariants}
        className="group relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Verified Badge */}
        <HolographicBadge />

        {/* Card */}
        <div
          className="relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.1)] backdrop-blur-xl transition-all duration-300"
          style={{
            background: 'rgba(10,10,10,0.8)',
            boxShadow: isHovered
              ? `0 0 40px ${accentColor}20, 0 20px 40px rgba(0,0,0,0.4)`
              : '0 4px 20px rgba(0,0,0,0.2)',
          }}
        >
          {/* Thumbnail area */}
          <div
            className="relative flex h-40 items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}05)`,
            }}
          >
            <motion.span
              className="text-4xl font-bold"
              style={{ color: accentColor }}
              animate={{
                textShadow: isHovered
                  ? `0 0 30px ${accentColor}80`
                  : `0 0 10px ${accentColor}40`,
              }}
            >
              {project.thumbnail}
            </motion.span>

            {/* Live Replay button */}
            {project.replayAvailable && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.8,
                }}
                onClick={() => setShowReplay(true)}
                className="absolute inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.7)] transition-all"
              >
                <div
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
                    boxShadow: `0 0 20px ${accentColor}60`,
                    color: '#050505',
                  }}
                >
                  <Play className="h-4 w-4" />
                  Live Replay
                </div>
              </motion.button>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="mb-1 text-sm font-semibold text-[#e0e0e0]">{project.title}</h3>
            <p className="mb-3 line-clamp-2 text-xs text-[#888888]">{project.description}</p>

            {/* Client & Rating */}
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs text-[#888888]">{project.clientName}</span>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-[#FFB400] text-[#FFB400]" />
                <span className="text-xs font-medium text-[#e0e0e0]">{project.pulseRating}</span>
              </div>
            </div>

            {/* Earnings */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#888888]">{project.completedAt}</span>
              <span
                className="text-sm font-semibold"
                style={{ color: '#00FF94' }}
              >
                ${project.earnings.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Hover overlay - Tech Stack & Pulse Rating */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-0 left-0 right-0 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(5,5,5,0.95)] p-4 backdrop-blur-xl"
              >
                {/* Tech Stack */}
                <div className="mb-3">
                  <div className="mb-2 flex items-center gap-1.5 text-xs text-[#888888]">
                    <Code className="h-3 w-3" />
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-md px-2 py-0.5 text-[10px]"
                        style={{
                          background: `${accentColor}15`,
                          color: accentColor,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pulse Rating details */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-6 w-6 items-center justify-center rounded-full"
                      style={{
                        background: `${accentColor}20`,
                      }}
                    >
                      <Star className="h-3 w-3 fill-[#FFB400] text-[#FFB400]" />
                    </div>
                    <div>
                      <motion.p
                        className="text-lg font-bold"
                        style={{ color: '#FFB400' }}
                        animate={{
                          textShadow: [
                            '0 0 10px rgba(255,180,0,0.3)',
                            '0 0 20px rgba(255,180,0,0.6)',
                            '0 0 10px rgba(255,180,0,0.3)',
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {project.pulseRating}
                      </motion.p>
                      <p className="text-[10px] text-[#888888]">Pulse Rating</p>
                    </div>
                  </div>
                  <button
                    className="flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] transition-colors"
                    style={{
                      background: `${accentColor}15`,
                      color: accentColor,
                    }}
                  >
                    <ExternalLink className="h-3 w-3" />
                    View Details
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Replay Modal */}
      <AnimatePresence>
        {showReplay && (
          <LiveReplayModal project={project} onClose={() => setShowReplay(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

export function VerifiedPortfolio() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#e0e0e0]">Verified Portfolio</h2>
          <p className="text-xs text-[#888888]">
            Projects verified through Aevora&apos;s Heartbeat tracking system
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs"
            style={{
              background: 'linear-gradient(135deg, rgba(0,163,255,0.1), rgba(0,255,148,0.1))',
              border: '1px solid rgba(0,255,148,0.2)',
              color: '#00FF94',
            }}
          >
            <Shield className="h-3.5 w-3.5" />
            All Verified
          </div>
        </div>
      </div>

      {/* Portfolio Grid */}
      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {SAMPLE_PORTFOLIO.map((project, index) => (
          <PortfolioCard key={project.id} project={project} index={index} />
        ))}
      </motion.div>

      {/* Stats footer */}
      <div
        className="grid grid-cols-3 gap-4 rounded-2xl border border-[rgba(255,255,255,0.1)] p-4 backdrop-blur-xl"
        style={{ background: 'rgba(10,10,10,0.6)' }}
      >
        <div className="text-center">
          <p className="text-2xl font-bold text-[#00A3FF]">{SAMPLE_PORTFOLIO.length}</p>
          <p className="text-xs text-[#888888]">Verified Projects</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-[#00FF94]">
            ${SAMPLE_PORTFOLIO.reduce((sum, p) => sum + p.earnings, 0).toLocaleString()}
          </p>
          <p className="text-xs text-[#888888]">Total Earned</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-[#FFB400]">
            {(SAMPLE_PORTFOLIO.reduce((sum, p) => sum + p.pulseRating, 0) / SAMPLE_PORTFOLIO.length).toFixed(1)}
          </p>
          <p className="text-xs text-[#888888]">Avg Pulse Rating</p>
        </div>
      </div>
    </div>
  )
}
