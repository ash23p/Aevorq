"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Paperclip, Sparkles, X, FileText, Image as ImageIcon, File, Upload } from 'lucide-react'

interface Message {
  id: string
  text: string
  simplifiedText?: string
  sender: 'user' | 'recipient'
  timestamp: Date
  seen: boolean
  files?: { name: string; type: 'image' | 'document' | 'other' }[]
}

interface TypewriterTextProps {
  text: string
  onComplete?: () => void
}

function TypewriterText({ text, onComplete }: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 20)
      return () => clearTimeout(timeout)
    } else {
      onComplete?.()
    }
  }, [currentIndex, text, onComplete])

  return (
    <span>
      {displayedText}
      {currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-4 bg-[#00FF94] ml-0.5 align-middle"
        />
      )}
    </span>
  )
}

function SeenIndicator({ seen }: { seen: boolean }) {
  return (
    <div className="flex items-center gap-0.5 mt-1">
      <motion.div
        className={`w-1.5 h-1.5 rounded-full ${seen ? 'bg-[#00A3FF]' : 'bg-[#333333]'}`}
        animate={seen ? {
          boxShadow: [
            '0 0 0px rgba(0, 163, 255, 0)',
            '0 0 6px rgba(0, 163, 255, 0.8)',
            '0 0 0px rgba(0, 163, 255, 0)',
          ]
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className={`w-1.5 h-1.5 rounded-full ${seen ? 'bg-[#00A3FF]' : 'bg-[#333333]'}`}
        animate={seen ? {
          boxShadow: [
            '0 0 0px rgba(0, 163, 255, 0)',
            '0 0 6px rgba(0, 163, 255, 0.8)',
            '0 0 0px rgba(0, 163, 255, 0)',
          ]
        } : {}}
        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
      />
    </div>
  )
}

const SAMPLE_MESSAGES: Message[] = [
  {
    id: '1',
    text: "Hey! I've just pushed the new microservices architecture with containerized Kubernetes pods and implemented a CI/CD pipeline using GitHub Actions.",
    simplifiedText: "Hey! I've set up the new system structure and automated the deployment process so updates go live faster.",
    sender: 'recipient',
    timestamp: new Date(Date.now() - 3600000),
    seen: true,
  },
  {
    id: '2',
    text: "That sounds great! How's the API latency looking after the Redis caching layer?",
    simplifiedText: "That sounds great! Is the app responding faster now with the speed improvements?",
    sender: 'user',
    timestamp: new Date(Date.now() - 3500000),
    seen: true,
  },
  {
    id: '3',
    text: "We're seeing sub-50ms p99 latency now. The cache hit ratio is around 94% which is excellent for our use case. I've also implemented rate limiting using a token bucket algorithm.",
    simplifiedText: "The app is now super fast - almost instant responses 94% of the time. I've also added protection against overloading the system.",
    sender: 'recipient',
    timestamp: new Date(Date.now() - 3400000),
    seen: true,
  },
  {
    id: '4',
    text: "Perfect! Can you share the Grafana dashboard link so I can monitor the metrics?",
    simplifiedText: "Perfect! Can you share the monitoring tool so I can track how everything's performing?",
    sender: 'user',
    timestamp: new Date(Date.now() - 3300000),
    seen: true,
  },
]

export function PulseChat() {
  const [messages, setMessages] = useState<Message[]>(SAMPLE_MESSAGES)
  const [newMessage, setNewMessage] = useState('')
  const [translatingId, setTranslatingId] = useState<string | null>(null)
  const [showSimplified, setShowSimplified] = useState<Set<string>>(new Set())
  const [isDragging, setIsDragging] = useState(false)
  const [attachedFiles, setAttachedFiles] = useState<{ name: string; type: 'image' | 'document' | 'other' }[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!newMessage.trim() && attachedFiles.length === 0) return

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date(),
      seen: false,
      files: attachedFiles.length > 0 ? attachedFiles : undefined,
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')
    setAttachedFiles([])

    // Simulate seen status after delay
    setTimeout(() => {
      setMessages(prev =>
        prev.map(m => m.id === message.id ? { ...m, seen: true } : m)
      )
    }, 1500)
  }

  const handleTranslate = (messageId: string) => {
    if (showSimplified.has(messageId)) {
      setShowSimplified(prev => {
        const next = new Set(prev)
        next.delete(messageId)
        return next
      })
    } else {
      setTranslatingId(messageId)
      setShowSimplified(prev => new Set(prev).add(messageId))
    }
  }

  const handleTranslateComplete = () => {
    setTranslatingId(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    processFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    processFiles(files)
  }

  const processFiles = (files: File[]) => {
    const newFiles = files.map(file => ({
      name: file.name,
      type: file.type.startsWith('image/') ? 'image' as const :
            file.type.includes('pdf') || file.type.includes('document') ? 'document' as const : 'other' as const
    }))
    setAttachedFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  }

  const getFileIcon = (type: 'image' | 'document' | 'other') => {
    switch (type) {
      case 'image': return ImageIcon
      case 'document': return FileText
      default: return File
    }
  }

  return (
    <div className="flex flex-col h-[600px] rounded-2xl border border-white/10 bg-[#080808] backdrop-blur-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00A3FF] to-[#00FF94] flex items-center justify-center text-sm font-semibold text-[#050505]">
              RC
            </div>
            <motion.div
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00FF94] border-2 border-[#0a0a0a]"
              animate={{
                boxShadow: [
                  '0 0 0px rgba(0, 255, 148, 0.5)',
                  '0 0 8px rgba(0, 255, 148, 0.8)',
                  '0 0 0px rgba(0, 255, 148, 0.5)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#e0e0e0]">Riya Chen</h3>
            <p className="text-xs text-[#00FF94]">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[rgba(0,255,148,0.1)] border border-[rgba(0,255,148,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-[#00FF94]" />
            <span className="text-xs text-[#00FF94]">AI Translate</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-4 z-10 rounded-xl border-2 border-dashed border-[#00A3FF] bg-[rgba(0,163,255,0.1)] backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center gap-3"
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#00A3FF]"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0, 0.3],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#00A3FF] to-[#00FF94] flex items-center justify-center">
                    <Upload className="w-7 h-7 text-[#050505]" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-[#e0e0e0]">Drop files here</p>
                  <p className="text-xs text-[#888888]">Holographic upload zone active</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === 'user'
                  ? 'bg-[#00A3FF] text-white rounded-br-sm'
                  : 'bg-[#1a1a1a] text-[#e0e0e0] rounded-bl-sm border border-white/5'
              }`}
            >
              {/* Message text or simplified version */}
              <p className="text-sm leading-relaxed">
                {showSimplified.has(message.id) && message.simplifiedText ? (
                  translatingId === message.id ? (
                    <TypewriterText
                      text={message.simplifiedText}
                      onComplete={handleTranslateComplete}
                    />
                  ) : (
                    message.simplifiedText
                  )
                ) : (
                  message.text
                )}
              </p>

              {/* Files */}
              {message.files && message.files.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {message.files.map((file, i) => {
                    const FileIcon = getFileIcon(file.type)
                    return (
                      <div
                        key={i}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs ${
                          message.sender === 'user'
                            ? 'bg-[rgba(255,255,255,0.2)] text-white'
                            : 'bg-[rgba(255,255,255,0.05)] text-[#888888]'
                        }`}
                      >
                        <FileIcon className="w-3 h-3" />
                        <span className="truncate max-w-[100px]">{file.name}</span>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* AI Translate toggle */}
              {message.simplifiedText && (
                <button
                  onClick={() => handleTranslate(message.id)}
                  className={`mt-2 flex items-center gap-1 text-xs transition-colors ${
                    message.sender === 'user'
                      ? 'text-white/70 hover:text-white'
                      : 'text-[#888888] hover:text-[#00FF94]'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {showSimplified.has(message.id) ? 'Show original' : 'Simplify'}
                </button>
              )}
            </div>

            {/* Timestamp and seen indicator */}
            <div className={`flex items-center gap-2 mt-1 px-1 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <span className="text-[10px] text-[#666666]">{formatTime(message.timestamp)}</span>
              {message.sender === 'user' && <SeenIndicator seen={message.seen} />}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Attached files preview */}
      <AnimatePresence>
        {attachedFiles.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 py-2 border-t border-white/5 bg-[#0a0a0a]"
          >
            <div className="flex flex-wrap gap-2">
              {attachedFiles.map((file, index) => {
                const FileIcon = getFileIcon(file.type)
                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex items-center gap-1.5 pl-2 pr-1 py-1 rounded-lg bg-[rgba(0,163,255,0.1)] border border-[rgba(0,163,255,0.2)] text-xs text-[#00A3FF]"
                  >
                    <FileIcon className="w-3 h-3" />
                    <span className="truncate max-w-[100px]">{file.name}</span>
                    <button
                      onClick={() => removeFile(index)}
                      className="p-0.5 rounded hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <div className="px-4 py-3 border-t border-white/10 bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-xl text-[#888888] hover:text-[#00A3FF] hover:bg-[rgba(0,163,255,0.1)] transition-colors"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#e0e0e0] placeholder-[#666666] focus:outline-none focus:border-[#00A3FF] transition-colors"
          />
          <motion.button
            onClick={handleSend}
            disabled={!newMessage.trim() && attachedFiles.length === 0}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl bg-[#00A3FF] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
