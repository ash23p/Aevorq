"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, User as UserIcon, Send, Shield, Code, Brain, Sparkles, Lock, KeyRound } from 'lucide-react'
import { getState, type User } from '@/lib/store'

interface OnboardingProps {
  onComplete: (user: User) => void
}

interface ChatMessage {
  sender: 'agent' | 'user'
  text: string
  options?: string[]
}

const CHALLENGE_CODE = `function findAnomaly(data) {
  // Fix: Return the first element where
  // value > mean + 2 * stdDev
  const mean = data.reduce((a, b) => a + b) / data.length;
  const std = Math.sqrt(
    data.map(x => (x - mean) ** 2)
      .reduce((a, b) => a + b) / data.length
  );
  return data.find(x => x > mean + 2 * std);
}`

export function Onboarding({ onComplete }: OnboardingProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [role, setRole] = useState<'freelancer' | 'client' | 'admin' | null>(null)
  const [skills, setSkills] = useState<string[]>([])
  const [showChallenge, setShowChallenge] = useState(false)
  const [challengeAnswer, setChallengeAnswer] = useState('')
  const [challengeComplete, setChallengeComplete] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  const [showPasswordScreen, setShowPasswordScreen] = useState(false)
  const [passwordValue, setPasswordValue] = useState('')
  const [passwordError, setPasswordError] = useState(false)
  const [passwordAttempts, setPasswordAttempts] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const ownerPassword = getState().platformConfig.ownerPassword

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const addAgentMessage = (text: string, options?: string[]) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, { sender: 'agent', text, options }])
    }, 800)
  }

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, { sender: 'user', text }])
  }

  useEffect(() => {
    addAgentMessage(
      "Welcome to Aevora. I'm your onboarding agent. Let's get you set up. What should I call you?",
    )
  }, [])

  const handleNameSubmit = () => {
    if (!inputValue.trim()) return
    const n = inputValue.trim()
    setName(n)
    addUserMessage(n)
    setInputValue('')

    const isOwnerName = n.toLowerCase() === 'ashwin pius'

    if (isOwnerName) {
      setIsOwner(true)
      setStep(1)
      setTimeout(() => {
        addAgentMessage('Identity recognized. Owner-level access requires authentication.')
        setTimeout(() => {
          setShowPasswordScreen(true)
        }, 1000)
      }, 400)
    } else {
      setStep(1)
      setTimeout(() => {
        addAgentMessage(
          `Great to meet you, ${n}. What role fits you best?`,
          ['AI Freelancer', 'Client'],
        )
      }, 400)
    }
  }

  const handlePasswordSubmit = () => {
    if (!passwordValue.trim()) return

    if (passwordValue === ownerPassword) {
      setShowPasswordScreen(false)
      setPasswordError(false)
      addAgentMessage('Authentication successful. Welcome back, Ashwin. Full owner access granted.')
      setTimeout(() => {
        onComplete({
          id: 'owner-1',
          name,
          role: 'admin',
          skills: [],
          skillBadge: true,
          avatar: 'A',
        })
      }, 1200)
    } else {
      setPasswordError(true)
      setPasswordAttempts(prev => prev + 1)
      setPasswordValue('')
      if (passwordAttempts >= 2) {
        setShowPasswordScreen(false)
        setIsOwner(false)
        addAgentMessage('Too many failed attempts. Reverting to standard onboarding.')
        setTimeout(() => {
          addAgentMessage(
            `Let's continue. What role fits you best?`,
            ['AI Freelancer', 'Client'],
          )
        }, 800)
      }
    }
  }

  const handleRoleSelect = (selected: string) => {
    const r = selected === 'AI Freelancer' ? 'freelancer' : 'client'
    setRole(r)
    addUserMessage(selected)
    setStep(2)

    if (r === 'freelancer') {
      setTimeout(() => {
        addAgentMessage(
          'Select your AI specializations:',
          ['NLP / LLMs', 'Computer Vision', 'MLOps', 'Reinforcement Learning', 'Data Engineering'],
        )
      }, 400)
    } else {
      setTimeout(() => {
        addAgentMessage("Perfect. You'll be able to post projects and find AI experts.")
        setTimeout(() => {
          onComplete({
            id: 'client-' + Date.now(),
            name,
            role: 'client',
            skills: [],
            skillBadge: false,
            avatar: name.charAt(0).toUpperCase(),
          })
        }, 1200)
      }, 400)
    }
  }

  const handleSkillSelect = (skill: string) => {
    const newSkills = skills.includes(skill) ? skills.filter(s => s !== skill) : [...skills, skill]
    setSkills(newSkills)
  }

  const handleSkillsConfirm = () => {
    if (skills.length === 0) return
    addUserMessage(skills.join(', '))
    setStep(3)
    setTimeout(() => {
      addAgentMessage(
        "Time for your 3-Minute Pulse Challenge. Prove your skills to earn your holographic badge. Ready?",
        ['Start Challenge'],
      )
    }, 400)
  }

  const handleStartChallenge = () => {
    addUserMessage('Start Challenge')
    setShowChallenge(true)
  }

  const handleChallengeSubmit = () => {
    const answer = challengeAnswer.trim().toLowerCase()
    if (answer.includes('find') || answer.includes('anomaly') || answer.includes('return') || answer.length > 10) {
      setChallengeComplete(true)
      setShowChallenge(false)
      addUserMessage('Challenge completed')
      setTimeout(() => {
        addAgentMessage("Excellent work! Skill Proven badge earned. Welcome to Aevora.")
        setTimeout(() => {
          onComplete({
            id: 'freelancer-' + Date.now(),
            name,
            role: 'freelancer',
            skills,
            skillBadge: true,
            avatar: name.charAt(0).toUpperCase(),
          })
        }, 1500)
      }, 400)
    } else {
      setChallengeAnswer('')
      addAgentMessage('Not quite right. Try analyzing the code more carefully.')
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] p-4">
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,163,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,163,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card relative w-full max-w-lg rounded-2xl p-1"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-[rgba(255,255,255,0.08)] px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(0,163,255,0.15)]">
            <Bot className="h-4 w-4 text-[#00A3FF]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#e0e0e0]">Aevora Agent</p>
            <p className="text-xs text-[#888888]">Quick-Chat Onboarding</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#00FF94]" />
            <span className="text-xs text-[#00FF94]">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="scrollbar-hide flex h-[400px] flex-col gap-3 overflow-y-auto p-5">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#00A3FF] text-[#050505]'
                      : 'border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] text-[#e0e0e0]'
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Options */}
          {messages.length > 0 && messages[messages.length - 1]?.options && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {step === 1 && messages[messages.length - 1].options?.map(opt => (
                <button
                  key={opt}
                  onClick={() => handleRoleSelect(opt)}
                  className="rounded-xl border border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.08)] px-4 py-2 text-sm text-[#00A3FF] transition-all hover:bg-[rgba(0,163,255,0.15)]"
                >
                  {opt}
                </button>
              ))}
              {step === 2 && !showChallenge && messages[messages.length - 1].options?.includes('NLP / LLMs') && (
                <div className="flex w-full flex-col gap-2">
                  <div className="flex flex-wrap gap-2">
                    {messages[messages.length - 1].options?.map(opt => (
                      <button
                        key={opt}
                        onClick={() => handleSkillSelect(opt)}
                        className={`rounded-xl border px-4 py-2 text-sm transition-all ${
                          skills.includes(opt)
                            ? 'border-[#00FF94] bg-[rgba(0,255,148,0.15)] text-[#00FF94]'
                            : 'border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {skills.length > 0 && (
                    <button
                      onClick={handleSkillsConfirm}
                      className="mt-1 self-end rounded-xl bg-[#00A3FF] px-5 py-2 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
                    >
                      Confirm Skills
                    </button>
                  )}
                </div>
              )}
              {step === 3 && messages[messages.length - 1].options?.includes('Start Challenge') && !showChallenge && !challengeComplete && (
                <button
                  onClick={handleStartChallenge}
                  className="rounded-xl border border-[#00FF94] bg-[rgba(0,255,148,0.1)] px-5 py-2 text-sm text-[#00FF94] transition-all hover:bg-[rgba(0,255,148,0.2)]"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Start Challenge
                  </span>
                </button>
              )}
            </motion.div>
          )}

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1.5 px-1"
            >
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[#00A3FF]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          )}

          {/* Pulse Challenge */}
          <AnimatePresence>
            {showChallenge && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card mt-2 rounded-xl p-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Code className="h-4 w-4 text-[#00FF94]" />
                  <span className="text-sm font-semibold text-[#00FF94]">Pulse Challenge</span>
                  <span className="ml-auto text-xs text-[#888888]">3 min</span>
                </div>
                <p className="mb-3 text-xs text-[#888888]">
                  What does this function return for the array [1, 2, 3, 4, 100]? Explain briefly.
                </p>
                <pre className="mb-3 overflow-x-auto rounded-lg bg-[rgba(0,0,0,0.4)] p-3 text-xs leading-relaxed text-[#e0e0e0]">
                  <code>{CHALLENGE_CODE}</code>
                </pre>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={challengeAnswer}
                    onChange={e => setChallengeAnswer(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleChallengeSubmit()}
                    placeholder="Your answer..."
                    className="flex-1 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-2 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none focus:border-[rgba(0,255,148,0.3)]"
                  />
                  <button
                    onClick={handleChallengeSubmit}
                    className="rounded-lg bg-[#00FF94] px-4 py-2 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
                  >
                    Submit
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Owner Password Screen */}
          <AnimatePresence>
            {showPasswordScreen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card mt-2 overflow-hidden rounded-xl"
              >
                <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(0,163,255,0.05)] px-4 py-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(0,163,255,0.15)]">
                    <KeyRound className="h-3.5 w-3.5 text-[#00A3FF]" />
                  </div>
                  <span className="text-sm font-semibold text-[#e0e0e0]">Owner Authentication</span>
                  <div className="ml-auto flex items-center gap-1">
                    <Lock className="h-3 w-3 text-[#888888]" />
                    <span className="text-xs text-[#888888]">Encrypted</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="mb-4 text-xs leading-relaxed text-[#888888]">
                    Enter the owner passphrase to unlock full access to the Aevora Command Center.
                  </p>
                  <div className="relative mb-3">
                    <input
                      type="password"
                      value={passwordValue}
                      onChange={e => { setPasswordValue(e.target.value); setPasswordError(false) }}
                      onKeyDown={e => e.key === 'Enter' && handlePasswordSubmit()}
                      placeholder="Enter passphrase..."
                      className={`w-full rounded-lg border bg-[rgba(255,255,255,0.04)] px-4 py-3 pr-12 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none transition-colors ${
                        passwordError
                          ? 'border-[#ff4444] focus:border-[#ff4444]'
                          : 'border-[rgba(255,255,255,0.08)] focus:border-[rgba(0,163,255,0.4)]'
                      }`}
                      autoFocus
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Lock className={`h-4 w-4 ${passwordError ? 'text-[#ff4444]' : 'text-[#555555]'}`} />
                    </div>
                  </div>
                  <AnimatePresence>
                    {passwordError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mb-3 text-xs text-[#ff4444]"
                      >
                        Incorrect passphrase. {2 - passwordAttempts} attempt{2 - passwordAttempts !== 1 ? 's' : ''} remaining.
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <button
                    onClick={handlePasswordSubmit}
                    className="w-full rounded-lg bg-[#00A3FF] py-2.5 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
                  >
                    Authenticate
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Badge earned */}
          <AnimatePresence>
            {challengeComplete && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto flex flex-col items-center gap-2 py-4"
              >
                <motion.div
                  className="relative flex h-20 w-20 items-center justify-center rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,255,148,0.2))',
                    boxShadow: '0 0 40px rgba(0,255,148,0.3), 0 0 80px rgba(0,163,255,0.15)',
                  }}
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                >
                  <Shield className="h-8 w-8 text-[#00FF94]" />
                </motion.div>
                <p className="text-sm font-semibold text-[#00FF94]">Skill Proven</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input */}
        {step === 0 && !showPasswordScreen && (
          <div className="border-t border-[rgba(255,255,255,0.08)] p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleNameSubmit()}
                placeholder="Type your name..."
                className="flex-1 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-2.5 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none focus:border-[rgba(0,163,255,0.3)]"
                autoFocus
              />
              <button
                onClick={handleNameSubmit}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00A3FF] text-[#050505] transition-all hover:brightness-110"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
