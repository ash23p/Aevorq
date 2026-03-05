"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DollarSign, Wallet, ArrowUpRight, TrendingUp, Activity,
  Shield, CreditCard, Building2, CheckCircle2, Loader2, AlertCircle
} from 'lucide-react'
import { GlassCard } from './glass-card'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface OwnerTreasuryProps {
  adminTreasury: number
  totalEarnings: number
  transactions: { id: string; amount: number; timestamp: string }[]
  monthlyReports: { month: string; escrowVolume: number; revenue: number }[]
}

export function OwnerTreasury({ adminTreasury, totalEarnings, transactions, monthlyReports }: OwnerTreasuryProps) {
  const [withdrawalAddress, setWithdrawalAddress] = useState('')
  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [withdrawalType, setWithdrawalType] = useState<'bank' | 'crypto'>('bank')
  const [isProcessing, setIsProcessing] = useState(false)
  const [withdrawalSuccess, setWithdrawalSuccess] = useState(false)
  const [animatedTreasury, setAnimatedTreasury] = useState(0)

  // Animate the treasury number on mount
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = adminTreasury / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= adminTreasury) {
        setAnimatedTreasury(adminTreasury)
        clearInterval(timer)
      } else {
        setAnimatedTreasury(current)
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [adminTreasury])

  const handleWithdrawal = () => {
    if (!withdrawalAddress || !withdrawalAmount) return
    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      setWithdrawalSuccess(true)
      setTimeout(() => {
        setWithdrawalSuccess(false)
        setWithdrawalAddress('')
        setWithdrawalAmount('')
      }, 3000)
    }, 2500)
  }

  // Calculate total vault volume from monthly reports
  const totalVaultVolume = monthlyReports.reduce((sum, r) => sum + r.escrowVolume, 0)
  
  // Generate ecosystem health data from monthly reports
  const ecosystemData = monthlyReports.map(report => ({
    name: report.month.split(' ')[0],
    volume: report.escrowVolume,
    revenue: report.revenue,
  }))

  // Calculate growth percentage
  const lastMonth = monthlyReports[monthlyReports.length - 1]
  const prevMonth = monthlyReports[monthlyReports.length - 2]
  const growthPercent = prevMonth ? Math.round(((lastMonth?.escrowVolume || 0) - prevMonth.escrowVolume) / prevMonth.escrowVolume * 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex flex-col gap-6"
    >
      {/* Treasury Hero Card */}
      <GlassCard className="relative overflow-hidden">
        {/* Animated background gradient */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, rgba(0,163,255,0.4) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(0,255,148,0.3) 0%, transparent 50%)',
          }}
        />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,163,255,0.1))',
                boxShadow: '0 0 40px rgba(0,163,255,0.2)',
              }}
            >
              <Shield className="h-6 w-6 text-[#00A3FF]" />
            </div>
            <div>
              <p className="text-sm text-[#888888]">{"Owner's Private Treasury"}</p>
              <p className="text-xs text-[#555555]">10% Platform Fees Accumulated</p>
            </div>
          </div>

          {/* Large glowing treasury amount */}
          <div className="text-center py-8">
            <motion.div
              className="relative inline-block"
              animate={{
                textShadow: [
                  '0 0 20px rgba(0,163,255,0.5), 0 0 40px rgba(0,163,255,0.3), 0 0 60px rgba(0,163,255,0.2)',
                  '0 0 30px rgba(0,163,255,0.7), 0 0 60px rgba(0,163,255,0.4), 0 0 90px rgba(0,163,255,0.3)',
                  '0 0 20px rgba(0,163,255,0.5), 0 0 40px rgba(0,163,255,0.3), 0 0 60px rgba(0,163,255,0.2)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-6xl md:text-7xl font-bold text-[#00A3FF]">
                ${animatedTreasury.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </motion.div>
            <p className="mt-3 text-sm text-[#888888]">Available for Withdrawal</p>
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
              <p className="text-xl font-semibold text-[#00FF94]">${totalEarnings.toLocaleString()}</p>
              <p className="text-xs text-[#555555] mt-1">Freelancer Payouts</p>
            </div>
            <div className="text-center py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
              <p className="text-xl font-semibold text-[#e0e0e0]">{transactions.length}</p>
              <p className="text-xs text-[#555555] mt-1">Transactions</p>
            </div>
            <div className="text-center py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
              <p className="text-xl font-semibold text-[#00A3FF]">+{growthPercent}%</p>
              <p className="text-xs text-[#555555] mt-1">MoM Growth</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Withdrawal Section */}
      <GlassCard>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
            <Wallet className="h-5 w-5 text-[#00FF94]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#e0e0e0]">Withdraw Funds</h3>
            <p className="text-xs text-[#555555]">Transfer to your bank or crypto wallet</p>
          </div>
        </div>

        {/* Withdrawal Type Toggle */}
        <div className="flex gap-2 mb-5">
          <button
            onClick={() => setWithdrawalType('bank')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
              withdrawalType === 'bank'
                ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF] border border-[rgba(0,163,255,0.3)]'
                : 'bg-[rgba(255,255,255,0.04)] text-[#888888] border border-transparent hover:border-[rgba(255,255,255,0.08)]'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Bank Account
          </button>
          <button
            onClick={() => setWithdrawalType('crypto')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
              withdrawalType === 'crypto'
                ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF] border border-[rgba(0,163,255,0.3)]'
                : 'bg-[rgba(255,255,255,0.04)] text-[#888888] border border-transparent hover:border-[rgba(255,255,255,0.08)]'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Crypto Wallet
          </button>
        </div>

        {/* Address Input */}
        <div className="mb-4">
          <label className="text-xs text-[#888888] mb-2 block">
            {withdrawalType === 'bank' ? 'Bank Account Number / IBAN' : 'Wallet Address (ETH/USDC)'}
          </label>
          <input
            type="text"
            value={withdrawalAddress}
            onChange={e => setWithdrawalAddress(e.target.value)}
            placeholder={withdrawalType === 'bank' ? 'Enter your bank account or IBAN...' : '0x...'}
            className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-[#e0e0e0] placeholder:text-[#555555] outline-none transition-all focus:border-[rgba(0,163,255,0.4)] focus:ring-2 focus:ring-[rgba(0,163,255,0.1)]"
          />
        </div>

        {/* Amount Input */}
        <div className="mb-6">
          <label className="text-xs text-[#888888] mb-2 block">Amount to Withdraw</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888888]">$</span>
            <input
              type="number"
              value={withdrawalAmount}
              onChange={e => setWithdrawalAmount(e.target.value)}
              placeholder="0.00"
              max={adminTreasury}
              className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] pl-8 pr-4 py-3 text-sm text-[#e0e0e0] placeholder:text-[#555555] outline-none transition-all focus:border-[rgba(0,163,255,0.4)] focus:ring-2 focus:ring-[rgba(0,163,255,0.1)] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button
              onClick={() => setWithdrawalAmount(adminTreasury.toString())}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#00A3FF] hover:underline"
            >
              Max
            </button>
          </div>
        </div>

        {/* Transfer Button */}
        <AnimatePresence mode="wait">
          {withdrawalSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-center gap-3 rounded-xl bg-[rgba(0,255,148,0.15)] py-4 text-[#00FF94]"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Transfer Initiated Successfully</span>
            </motion.div>
          ) : (
            <motion.button
              key="transfer"
              whileTap={{ scale: 0.98 }}
              onClick={handleWithdrawal}
              disabled={isProcessing || !withdrawalAddress || !withdrawalAmount}
              className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#00A3FF] to-[#00D4FF] py-4 text-base font-semibold text-[#050505] transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Processing Transfer...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <ArrowUpRight className="h-5 w-5" />
                  Transfer Funds
                </span>
              )}
              
              {/* Processing animation overlay */}
              {isProcessing && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Fee notice */}
        <p className="mt-4 text-center text-xs text-[#555555]">
          {withdrawalType === 'bank' 
            ? 'Bank transfers typically complete within 2-3 business days. No fees.' 
            : 'Crypto transfers are instant. Network gas fees may apply.'}
        </p>
      </GlassCard>

      {/* Global Ecosystem Health Chart */}
      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
              <Activity className="h-5 w-5 text-[#00A3FF]" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#e0e0e0]">Global Ecosystem Health</h3>
              <p className="text-xs text-[#555555]">Platform-wide Vault Volume</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-[#00A3FF]">${totalVaultVolume.toLocaleString()}</p>
            <p className="text-xs text-[#555555]">Total Volume</p>
          </div>
        </div>

        {/* Area Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ecosystemData}>
              <defs>
                <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00A3FF" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00A3FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FF94" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00FF94" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#888888', fontSize: 11 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#888888', fontSize: 11 }} 
                tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  background: 'rgba(5,5,5,0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#e0e0e0',
                  fontSize: '12px',
                }}
                formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name === 'volume' ? 'Vault Volume' : 'Revenue'
                ]}
              />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#00A3FF"
                strokeWidth={2}
                fill="url(#volumeGradient)"
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#00FF94"
                strokeWidth={2}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#00A3FF]" />
            <span className="text-xs text-[#888888]">Vault Volume</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#00FF94]" />
            <span className="text-xs text-[#888888]">Revenue</span>
          </div>
        </div>
      </GlassCard>

      {/* Recent Transactions */}
      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
            <TrendingUp className="h-5 w-5 text-[#00FF94]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#e0e0e0]">Recent Fee Collections</h3>
            <p className="text-xs text-[#555555]">Latest platform fee transactions</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {transactions.slice(0, 5).map((tx, i) => (
            <div
              key={tx.id}
              className="flex items-center justify-between py-3 px-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(0,255,148,0.1)]">
                  <DollarSign className="h-4 w-4 text-[#00FF94]" />
                </div>
                <div>
                  <p className="text-sm text-[#e0e0e0]">Platform Fee</p>
                  <p className="text-xs text-[#555555]">{new Date(tx.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#00FF94]">
                +${(tx.amount * 0.1).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
          
          {transactions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <AlertCircle className="h-8 w-8 text-[#555555] mb-2" />
              <p className="text-sm text-[#888888]">No transactions yet</p>
              <p className="text-xs text-[#555555]">Fees will appear here as projects complete</p>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}
