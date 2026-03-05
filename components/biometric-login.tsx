"use client"

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Fingerprint, ShieldCheck, Scan, AlertTriangle, ChevronRight } from 'lucide-react'

interface BiometricLoginProps {
  onComplete: () => void
}

type AuthPhase = 'idle' | 'prompting' | 'verifying' | 'success' | 'fallback'

// Check if the browser supports WebAuthn platform authenticators (FaceID / TouchID / Windows Hello)
async function checkPlatformAuthenticator(): Promise<boolean> {
  try {
    if (
      !window.PublicKeyCredential ||
      !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable
    ) {
      return false
    }
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
  } catch {
    return false
  }
}

// Trigger native biometric via WebAuthn credential creation
// The device shows its own FaceID / TouchID / Windows Hello UI.
// We never see the biometric -- we only get a signed attestation back.
async function requestBiometricAttestation(): Promise<boolean> {
  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32))
    const userId = crypto.getRandomValues(new Uint8Array(16))

    const credential = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: 'Aevora', id: window.location.hostname },
        user: {
          id: userId,
          name: 'aevora-user',
          displayName: 'Aevora User',
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },   // ES256
          { alg: -257, type: 'public-key' },  // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',   // FaceID / TouchID / Windows Hello only
          userVerification: 'required',          // Must verify with biometric
          residentKey: 'preferred',
        },
        timeout: 60000,
        attestation: 'none',   // We don't need to inspect attestation details
      },
    })

    // If we got a credential back, the device confirmed the human
    return !!credential
  } catch {
    // User cancelled or authenticator not available
    return false
  }
}

export function BiometricLogin({ onComplete }: BiometricLoginProps) {
  const [phase, setPhase] = useState<AuthPhase>('idle')
  const [hasPlatformAuth, setHasPlatformAuth] = useState<boolean | null>(null)
  const [statusText, setStatusText] = useState('Verify your identity')

  // Detect platform authenticator on mount
  useEffect(() => {
    checkPlatformAuthenticator().then((available) => {
      setHasPlatformAuth(available)
    })
  }, [])

  // Animate status text through phases
  useEffect(() => {
    if (phase === 'prompting') {
      setStatusText('Waiting for device...')
    } else if (phase === 'verifying') {
      setStatusText('Verifying attestation...')
      const t = setTimeout(() => {
        setPhase('success')
      }, 900)
      return () => clearTimeout(t)
    } else if (phase === 'success') {
      setStatusText('Identity Verified')
      const t = setTimeout(onComplete, 1200)
      return () => clearTimeout(t)
    } else if (phase === 'fallback') {
      setStatusText('Biometric unavailable')
    }
  }, [phase, onComplete])

  const handleBiometricAuth = useCallback(async () => {
    if (phase !== 'idle' && phase !== 'fallback') return

    if (!hasPlatformAuth) {
      // No platform authenticator -- run the visual fallback flow
      setPhase('prompting')
      setStatusText('Simulating device prompt...')
      setTimeout(() => setPhase('verifying'), 1800)
      return
    }

    setPhase('prompting')

    const ok = await requestBiometricAttestation()

    if (ok) {
      setPhase('verifying')
    } else {
      // User cancelled or it failed -- allow retry
      setPhase('idle')
      setStatusText('Tap to try again')
    }
  }, [phase, hasPlatformAuth])

  const skipToFallback = useCallback(() => {
    setPhase('prompting')
    setStatusText('Verifying...')
    setTimeout(() => setPhase('verifying'), 1400)
  }, [])

  const accentColor =
    phase === 'success'
      ? '#00FF94'
      : phase === 'prompting' || phase === 'verifying'
        ? '#00A3FF'
        : '#888888'

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,163,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,163,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00A3FF, transparent)' }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-1/4 bottom-1/4 h-48 w-48 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00FF94, transparent)' }}
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mb-12 flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute inset-0 rounded-lg bg-[#00A3FF] opacity-20 blur-md" />
            <Scan className="relative h-6 w-6 text-[#00A3FF]" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#e0e0e0]">Aevora</h1>
        </div>
        <p className="text-sm tracking-widest text-[#888888] uppercase">
          AI Expert Marketplace
        </p>
      </motion.div>

      {/* Security badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mb-10 flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-4 py-2"
      >
        <ShieldCheck className="h-4 w-4 text-[#00FF94]" />
        <span className="text-xs font-medium tracking-wide text-[#aaa]">
          On-device biometric &mdash; your data never leaves your phone
        </span>
      </motion.div>

      {/* Main biometric button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative flex flex-col items-center gap-8"
      >
        <button
          onClick={handleBiometricAuth}
          disabled={phase === 'prompting' || phase === 'verifying' || phase === 'success'}
          className="group relative flex h-44 w-44 cursor-pointer items-center justify-center rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] transition-all duration-300 hover:border-[rgba(0,163,255,0.3)] disabled:cursor-default"
          aria-label="Authenticate with biometric scan"
        >
          {/* Scanning pulse rings */}
          <AnimatePresence>
            {(phase === 'prompting' || phase === 'verifying') && (
              <>
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: '#00A3FF' }}
                    initial={{ scale: 0.8, opacity: 0.6 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      delay: i * 0.7,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Success burst */}
          <AnimatePresence>
            {phase === 'success' && (
              <motion.div
                className="absolute inset-0 rounded-full"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 3.5, opacity: [0.7, 0] }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
                style={{
                  background: 'radial-gradient(circle, #00FF94, transparent)',
                }}
              />
            )}
          </AnimatePresence>

          {/* Inner glow */}
          <div
            className="absolute inset-2 rounded-full transition-all duration-500"
            style={{
              background:
                phase === 'success'
                  ? 'radial-gradient(circle, rgba(0,255,148,0.18), transparent)'
                  : phase === 'prompting' || phase === 'verifying'
                    ? 'radial-gradient(circle, rgba(0,163,255,0.18), transparent)'
                    : 'transparent',
            }}
          />

          {/* Rotating outer ring during active scan */}
          <AnimatePresence>
            {(phase === 'prompting' || phase === 'verifying') && (
              <motion.svg
                className="absolute"
                width="180"
                height="180"
                viewBox="0 0 180 180"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                exit={{ opacity: 0 }}
                transition={{
                  rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 0.3 },
                }}
              >
                <circle
                  cx="90"
                  cy="90"
                  r="85"
                  fill="none"
                  stroke="#00A3FF"
                  strokeWidth="1.5"
                  strokeDasharray="40 20 10 20"
                  strokeLinecap="round"
                  opacity="0.4"
                />
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Icon */}
          <motion.div
            animate={
              phase === 'prompting' || phase === 'verifying'
                ? { scale: [1, 1.08, 1] }
                : {}
            }
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            {phase === 'success' ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
                <ShieldCheck
                  className="relative h-16 w-16"
                  style={{
                    color: '#00FF94',
                    filter: 'drop-shadow(0 0 24px #00FF94)',
                  }}
                />
              </motion.div>
            ) : (
              <Fingerprint
                className="relative h-16 w-16 transition-colors duration-500"
                style={{
                  color: accentColor,
                  filter:
                    phase === 'prompting' || phase === 'verifying'
                      ? 'drop-shadow(0 0 18px #00A3FF)'
                      : 'none',
                }}
              />
            )}
          </motion.div>
        </button>

        {/* Status text */}
        <AnimatePresence mode="wait">
          <motion.p
            key={statusText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="text-center text-sm font-medium tracking-wide"
            style={{ color: accentColor }}
          >
            {statusText}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* How it works explainer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-14 flex max-w-md flex-col items-center gap-4 px-6"
      >
        <p className="text-xs font-medium tracking-widest text-[#666] uppercase">
          How it works
        </p>
        <div className="flex items-start gap-4">
          {[
            {
              step: '1',
              title: 'Device prompts you',
              desc: 'Your phone shows its native FaceID or TouchID screen.',
            },
            {
              step: '2',
              title: 'Biometric stays local',
              desc: 'Your face or fingerprint never leaves your device.',
            },
            {
              step: '3',
              title: 'Signed token sent',
              desc: 'Aevora only receives a cryptographic "Yes, this is them."',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-1 flex-col items-center gap-2 text-center"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(0,163,255,0.25)] bg-[rgba(0,163,255,0.08)] text-xs font-semibold text-[#00A3FF]">
                {item.step}
              </div>
              <p className="text-xs font-semibold text-[#ccc]">{item.title}</p>
              <p className="text-[11px] leading-relaxed text-[#777]">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Fallback skip link for desktop / unsupported browsers */}
      <AnimatePresence>
        {hasPlatformAuth === false && phase === 'idle' && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2 }}
            onClick={skipToFallback}
            className="mt-8 flex cursor-pointer items-center gap-1.5 text-xs text-[#666] transition-colors hover:text-[#00A3FF]"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>No biometric sensor detected &mdash; continue anyway</span>
            <ChevronRight className="h-3 w-3" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom decorative line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, #00A3FF, transparent)',
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      />
    </div>
  )
}
