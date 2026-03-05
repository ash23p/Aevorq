"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DollarSign, Shield, AlertTriangle, Lock, Unlock, Users, Activity,
  TrendingUp, Crown, Sliders, Megaphone, Gift, ChevronDown, ChevronUp,
  Plus, Trash2, Check, X, Zap, Globe, Gauge, Wallet, Bell, ToggleLeft, ToggleRight,
  Edit3, Save, Tag, Layers
} from 'lucide-react'
import { GlassCard } from './glass-card'
import { MembersTab } from './members-tab'
import { OwnerTreasury } from './owner-treasury'
import { useAevora } from '@/hooks/use-aevora'
import { type PlatformConfig, type PremiumTier } from '@/lib/store'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'

type AdminTab = 'overview' | 'treasury' | 'members' | 'pricing' | 'platform' | 'announcements'

function ToggleSwitch({ enabled, onChange, label, description }: {
  enabled: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-[#e0e0e0]">{label}</p>
        {description && <p className="mt-0.5 text-xs text-[#555555]">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className="relative flex h-6 w-11 shrink-0 items-center rounded-full transition-colors"
        style={{
          background: enabled ? 'rgba(0,255,148,0.3)' : 'rgba(255,255,255,0.08)',
        }}
      >
        <motion.div
          animate={{ x: enabled ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="h-4 w-4 rounded-full"
          style={{
            background: enabled ? '#00FF94' : '#555555',
          }}
        />
      </button>
    </div>
  )
}

function NumberInput({ value, onChange, label, description, prefix, suffix, min, max, step }: {
  value: number
  onChange: (v: number) => void
  label: string
  description?: string
  prefix?: string
  suffix?: string
  min?: number
  max?: number
  step?: number
}) {
  return (
    <div>
      <p className="mb-1.5 text-sm text-[#e0e0e0]">{label}</p>
      {description && <p className="mb-2 text-xs text-[#555555]">{description}</p>}
      <div className="flex items-center gap-1 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3">
        {prefix && <span className="text-sm text-[#888888]">{prefix}</span>}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step ?? 1}
          onChange={e => onChange(Number(e.target.value))}
          className="w-full bg-transparent py-2.5 text-sm text-[#e0e0e0] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && <span className="text-sm text-[#888888]">{suffix}</span>}
      </div>
    </div>
  )
}

export function AdminPanel() {
  const { state, update } = useAevora()
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [editingTier, setEditingTier] = useState<string | null>(null)
  const [newFeature, setNewFeature] = useState('')
  const [newAnnouncement, setNewAnnouncement] = useState('')
  const [saveFlash, setSaveFlash] = useState(false)

  const config = state.platformConfig

  const updateConfig = (partial: Partial<PlatformConfig>) => {
    update({ platformConfig: { ...config, ...partial } })
    setSaveFlash(true)
    setTimeout(() => setSaveFlash(false), 1500)
  }

  const updateTier = (tierId: string, partial: Partial<PremiumTier>) => {
    const premiumTiers = config.premiumTiers.map(t =>
      t.id === tierId ? { ...t, ...partial } : t
    )
    updateConfig({ premiumTiers })
  }

  const addTier = () => {
    const newTier: PremiumTier = {
      id: `tier-${Date.now()}`,
      name: 'New Tier',
      price: 49,
      billingCycle: 'monthly',
      features: ['Feature 1'],
      active: true,
    }
    updateConfig({ premiumTiers: [...config.premiumTiers, newTier] })
    setEditingTier(newTier.id)
  }

  const removeTier = (tierId: string) => {
    updateConfig({ premiumTiers: config.premiumTiers.filter(t => t.id !== tierId) })
  }

  const addFeatureToTier = (tierId: string) => {
    if (!newFeature.trim()) return
    const tier = config.premiumTiers.find(t => t.id === tierId)
    if (!tier) return
    updateTier(tierId, { features: [...tier.features, newFeature.trim()] })
    setNewFeature('')
  }

  const removeFeatureFromTier = (tierId: string, featureIndex: number) => {
    const tier = config.premiumTiers.find(t => t.id === tierId)
    if (!tier) return
    updateTier(tierId, { features: tier.features.filter((_, i) => i !== featureIndex) })
  }

  const addAnnouncement = () => {
    if (!newAnnouncement.trim()) return
    updateConfig({
      announcements: [
        ...config.announcements,
        { id: `a-${Date.now()}`, text: newAnnouncement.trim(), active: true, createdAt: new Date().toISOString().slice(0, 10) },
      ],
    })
    setNewAnnouncement('')
  }

  const removeAnnouncement = (id: string) => {
    updateConfig({ announcements: config.announcements.filter(a => a.id !== id) })
  }

  const toggleAnnouncement = (id: string) => {
    updateConfig({
      announcements: config.announcements.map(a =>
        a.id === id ? { ...a, active: !a.active } : a
      ),
    })
  }

  const toggleVaultFreeze = () => {
    update({ vaultFrozen: !state.vaultFrozen })
  }

  const totalEscrow = state.projects
    .filter(p => p.escrowFunded && p.status === 'in-progress')
    .reduce((sum, p) => sum + p.escrowAmount, 0)

  const totalProjectValue = state.projects.reduce((sum, p) => sum + p.budget, 0)

  const chartData = [
    { name: 'Treasury', value: state.adminTreasury, color: '#00FF94' },
    { name: 'Escrow', value: totalEscrow, color: '#00A3FF' },
    { name: 'Earnings', value: state.totalEarnings, color: '#0088dd' },
  ]

  const tabs: { id: AdminTab; label: string; icon: typeof Shield }[] = [
    { id: 'overview', label: 'Overview', icon: Gauge },
    { id: 'treasury', label: 'Treasury', icon: Wallet },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'pricing', label: 'Premium Pricing', icon: Crown },
    { id: 'platform', label: 'Platform Settings', icon: Sliders },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Admin Header */}
      <GlassCard className="relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,255,148,0.2))',
                boxShadow: '0 0 30px rgba(0,163,255,0.15)',
              }}
            >
              <Shield className="h-7 w-7 text-[#00A3FF]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#e0e0e0]">{"Owner's Command Center"}</h2>
              <p className="text-sm text-[#888888]">Full platform control and customization</p>
            </div>
          </div>
          <AnimatePresence>
            {saveFlash && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2 rounded-xl bg-[rgba(0,255,148,0.1)] px-4 py-2 text-sm text-[#00FF94]"
              >
                <Check className="h-4 w-4" />
                Saved
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all ${
              activeTab === tab.id
                ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF]'
                : 'text-[#888888] hover:bg-[rgba(255,255,255,0.04)] hover:text-[#e0e0e0]'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <GlassCard>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
                    <DollarSign className="h-5 w-5 text-[#00FF94]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#888888]">Admin Treasury</p>
                    <p className="text-xl font-bold text-[#00FF94]">
                      ${state.adminTreasury.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#555555]">{config.platformFeePercent}% platform fees collected</p>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
                    <Lock className="h-5 w-5 text-[#00A3FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#888888]">Escrow Held</p>
                    <p className="text-xl font-bold text-[#00A3FF]">
                      ${totalEscrow.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#555555]">Active project escrows</p>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
                    <Gift className="h-5 w-5 text-[#00A3FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#888888]">Free Premium</p>
                    <p className="text-xl font-bold text-[#e0e0e0]">
                      {config.freePremiumUsed}/{config.freePremiumSlots}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#555555]">Slots claimed by early users</p>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
                    <Activity className="h-5 w-5 text-[#00A3FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#888888]">Transactions</p>
                    <p className="text-xl font-bold text-[#e0e0e0]">{state.transactions.length}</p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#555555]">Completed settlements</p>
              </GlassCard>
            </div>

            {/* Chart */}
            <GlassCard>
              <h3 className="mb-4 text-sm font-semibold text-[#e0e0e0]">Financial Overview</h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} barSize={40}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888888', fontSize: 11 }} tickFormatter={v => `$${v}`} />
                    <Tooltip
                      contentStyle={{ background: 'rgba(5,5,5,0.9)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#e0e0e0', fontSize: '12px' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Safety Override */}
            <GlassCard className="relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <AlertTriangle className={`h-5 w-5 ${state.vaultFrozen ? 'text-[#ff4444]' : 'text-[#888888]'}`} />
                  <h3 className="text-sm font-semibold text-[#e0e0e0]">Safety Override</h3>
                </div>
                <p className="mt-2 text-xs text-[#888888]">
                  Emergency control to freeze the Digital Vault. When active, all fund releases and mediations are paused.
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <motion.button
                    onClick={toggleVaultFreeze}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all ${
                      state.vaultFrozen
                        ? 'bg-[#00FF94] text-[#050505] hover:brightness-110'
                        : 'bg-[#ff4444] text-[#ffffff] hover:brightness-110'
                    }`}
                  >
                    {state.vaultFrozen ? <><Unlock className="h-4 w-4" /> Unfreeze Vault</> : <><Lock className="h-4 w-4" /> Freeze Vault</>}
                  </motion.button>
                  <span className="text-xs text-[#888888]">
                    Status:{' '}
                    <span style={{ color: state.vaultFrozen ? '#ff4444' : '#00FF94' }}>
                      {state.vaultFrozen ? 'FROZEN' : 'OPERATIONAL'}
                    </span>
                  </span>
                </div>
              </div>
              {state.vaultFrozen && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.03]"
                  style={{ backgroundImage: 'repeating-linear-gradient(45deg, #ff4444 0px, #ff4444 10px, transparent 10px, transparent 20px)' }}
                />
              )}
            </GlassCard>

            {/* All Projects */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-[#e0e0e0]">All Projects</h3>
              <div className="flex flex-col gap-2">
                {state.projects.map(project => (
                  <GlassCard key={project.id} className="flex items-center gap-4 py-3">
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{
                        background: project.status === 'open' ? '#00A3FF' : project.status === 'in-progress' ? '#00FF94' : project.status === 'completed' ? '#888888' : '#ff4444',
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-sm text-[#e0e0e0]">{project.title}</p>
                      <p className="text-xs capitalize text-[#888888]">{project.status}</p>
                    </div>
                    <span className="text-sm text-[#888888]">${project.budget.toLocaleString()}</span>
                    {project.escrowFunded && (
                      <span className="rounded-full bg-[rgba(0,255,148,0.1)] px-2 py-0.5 text-xs text-[#00FF94]">Escrowed</span>
                    )}
                  </GlassCard>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TREASURY TAB */}
        {activeTab === 'treasury' && (
          <OwnerTreasury
            adminTreasury={state.adminTreasury}
            totalEarnings={state.totalEarnings}
            transactions={state.transactions}
            monthlyReports={config.monthlyReports}
          />
        )}

        {/* MEMBERS TAB */}
        {activeTab === 'members' && (
          <MembersTab members={state.members || []} />
        )}

        {/* PRICING TAB */}
        {activeTab === 'pricing' && (
          <motion.div
            key="pricing"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-6"
          >
            {/* Free Premium Offer */}
            <GlassCard className="relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{ background: 'linear-gradient(135deg, #00A3FF, #00FF94)' }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
                    <Gift className="h-5 w-5 text-[#00FF94]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#e0e0e0]">Free Premium Offer</h3>
                    <p className="text-xs text-[#888888]">Grant early adopters complimentary premium access</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <NumberInput
                    label="Total Free Slots"
                    description="Number of users who get premium for free"
                    value={config.freePremiumSlots}
                    onChange={v => updateConfig({ freePremiumSlots: v })}
                    min={0}
                    max={1000}
                    suffix="users"
                  />
                  <NumberInput
                    label="Slots Claimed"
                    description="Currently used free premium slots"
                    value={config.freePremiumUsed}
                    onChange={v => updateConfig({ freePremiumUsed: v })}
                    min={0}
                    max={config.freePremiumSlots}
                    suffix="used"
                  />
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #00A3FF, #00FF94)' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${config.freePremiumSlots > 0 ? (config.freePremiumUsed / config.freePremiumSlots) * 100 : 0}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-xs text-[#888888]">
                    {config.freePremiumSlots - config.freePremiumUsed} remaining
                  </span>
                </div>
              </div>
            </GlassCard>

            {/* Premium Tiers */}
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#e0e0e0]">Premium Tiers</h3>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={addTier}
                className="flex items-center gap-1.5 rounded-lg bg-[rgba(0,163,255,0.12)] px-3 py-1.5 text-xs text-[#00A3FF] transition-colors hover:bg-[rgba(0,163,255,0.2)]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Tier
              </motion.button>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {config.premiumTiers.map((tier) => {
                const isEditing = editingTier === tier.id
                return (
                  <GlassCard key={tier.id} className="relative flex flex-col">
                    {/* Tier Header */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg"
                          style={{
                            background: tier.price === 0
                              ? 'rgba(255,255,255,0.06)'
                              : tier.price < 50
                                ? 'rgba(0,163,255,0.15)'
                                : 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,255,148,0.2))',
                          }}
                        >
                          {tier.price === 0 ? <Layers className="h-4 w-4 text-[#888888]" /> :
                           tier.price < 50 ? <Zap className="h-4 w-4 text-[#00A3FF]" /> :
                           <Crown className="h-4 w-4 text-[#00FF94]" />}
                        </div>
                        {isEditing ? (
                          <input
                            value={tier.name}
                            onChange={e => updateTier(tier.id, { name: e.target.value })}
                            className="w-24 rounded border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] px-2 py-1 text-sm text-[#e0e0e0] outline-none"
                          />
                        ) : (
                          <span className="text-sm font-semibold text-[#e0e0e0]">{tier.name}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingTier(isEditing ? null : tier.id)}
                          className="rounded-lg p-1.5 text-[#888888] transition-colors hover:bg-[rgba(255,255,255,0.06)] hover:text-[#e0e0e0]"
                        >
                          {isEditing ? <Check className="h-3.5 w-3.5 text-[#00FF94]" /> : <Edit3 className="h-3.5 w-3.5" />}
                        </button>
                        {config.premiumTiers.length > 1 && (
                          <button
                            onClick={() => removeTier(tier.id)}
                            className="rounded-lg p-1.5 text-[#888888] transition-colors hover:bg-[rgba(255,68,68,0.1)] hover:text-[#ff4444]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      {isEditing ? (
                        <div className="flex items-end gap-2">
                          <div className="flex-1">
                            <label className="mb-1 block text-xs text-[#555555]">Price</label>
                            <div className="flex items-center rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-2">
                              <span className="text-sm text-[#888888]">$</span>
                              <input
                                type="number"
                                value={tier.price}
                                min={0}
                                onChange={e => updateTier(tier.id, { price: Number(e.target.value) })}
                                className="w-full bg-transparent py-2 text-sm text-[#e0e0e0] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                              />
                            </div>
                          </div>
                          <select
                            value={tier.billingCycle}
                            onChange={e => updateTier(tier.id, { billingCycle: e.target.value as 'monthly' | 'yearly' })}
                            className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-2 py-2 text-xs text-[#e0e0e0] outline-none"
                          >
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                          </select>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold text-[#e0e0e0]">
                            {tier.price === 0 ? 'Free' : `$${tier.price}`}
                          </span>
                          {tier.price > 0 && (
                            <span className="text-sm text-[#555555]">/{tier.billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Active Toggle */}
                    <div className="mb-4">
                      <ToggleSwitch
                        enabled={tier.active}
                        onChange={v => updateTier(tier.id, { active: v })}
                        label="Active"
                        description={tier.active ? 'Visible to users' : 'Hidden from users'}
                      />
                    </div>

                    {/* Features */}
                    <div className="flex-1">
                      <p className="mb-2 text-xs font-medium text-[#888888]">Features</p>
                      <div className="flex flex-col gap-1.5">
                        {tier.features.map((feature, fi) => (
                          <div key={fi} className="flex items-center gap-2">
                            <Check className="h-3 w-3 shrink-0 text-[#00FF94]" />
                            <span className="flex-1 text-xs text-[#e0e0e0]">{feature}</span>
                            {isEditing && (
                              <button
                                onClick={() => removeFeatureFromTier(tier.id, fi)}
                                className="text-[#555555] transition-colors hover:text-[#ff4444]"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        ))}
                        {isEditing && (
                          <div className="mt-1 flex items-center gap-1">
                            <input
                              value={newFeature}
                              onChange={e => setNewFeature(e.target.value)}
                              onKeyDown={e => e.key === 'Enter' && addFeatureToTier(tier.id)}
                              placeholder="Add feature..."
                              className="flex-1 rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-2 py-1 text-xs text-[#e0e0e0] placeholder-[#555555] outline-none"
                            />
                            <button
                              onClick={() => addFeatureToTier(tier.id)}
                              className="rounded bg-[rgba(0,163,255,0.12)] p-1 text-[#00A3FF] transition-colors hover:bg-[rgba(0,163,255,0.25)]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* PLATFORM SETTINGS TAB */}
        {activeTab === 'platform' && (
          <motion.div
            key="platform"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-6"
          >
            {/* General Settings */}
            <GlassCard>
              <div className="mb-5 flex items-center gap-3">
                <Globe className="h-5 w-5 text-[#00A3FF]" />
                <h3 className="text-base font-semibold text-[#e0e0e0]">General</h3>
              </div>
              <div className="flex flex-col gap-5">
                <div>
                  <p className="mb-1.5 text-sm text-[#e0e0e0]">Platform Name</p>
                  <input
                    value={config.platformName}
                    onChange={e => updateConfig({ platformName: e.target.value })}
                    className="w-full rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-2.5 text-sm text-[#e0e0e0] outline-none transition-colors focus:border-[rgba(0,163,255,0.4)]"
                  />
                </div>
                <ToggleSwitch
                  enabled={config.signupOpen}
                  onChange={v => updateConfig({ signupOpen: v })}
                  label="Open Registration"
                  description="Allow new users to sign up to the platform"
                />
                <ToggleSwitch
                  enabled={config.maintenanceMode}
                  onChange={v => updateConfig({ maintenanceMode: v })}
                  label="Maintenance Mode"
                  description="Show maintenance page to all non-admin users"
                />
              </div>
            </GlassCard>

            {/* Financial Settings */}
            <GlassCard>
              <div className="mb-5 flex items-center gap-3">
                <Wallet className="h-5 w-5 text-[#00FF94]" />
                <h3 className="text-base font-semibold text-[#e0e0e0]">Financial</h3>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <NumberInput
                  label="Platform Fee"
                  description="Percentage taken from each transaction"
                  value={config.platformFeePercent}
                  onChange={v => updateConfig({ platformFeePercent: v })}
                  min={0}
                  max={50}
                  suffix="%"
                />
                <NumberInput
                  label="Escrow Hold Period"
                  description="Days funds are held before auto-release"
                  value={config.escrowHoldDays}
                  onChange={v => updateConfig({ escrowHoldDays: v })}
                  min={1}
                  max={90}
                  suffix="days"
                />
                <NumberInput
                  label="Min Project Budget"
                  description="Minimum allowed project budget"
                  value={config.minProjectBudget}
                  onChange={v => updateConfig({ minProjectBudget: v })}
                  min={0}
                  prefix="$"
                />
                <NumberInput
                  label="Max Project Budget"
                  description="Maximum allowed project budget"
                  value={config.maxProjectBudget}
                  onChange={v => updateConfig({ maxProjectBudget: v })}
                  min={config.minProjectBudget}
                  prefix="$"
                />
              </div>
            </GlassCard>

            {/* Matching Settings */}
            <GlassCard>
              <div className="mb-5 flex items-center gap-3">
                <Zap className="h-5 w-5 text-[#00A3FF]" />
                <h3 className="text-base font-semibold text-[#e0e0e0]">AI Matching</h3>
              </div>
              <div className="flex flex-col gap-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#e0e0e0]">Match Visibility Threshold</p>
                      <p className="text-xs text-[#555555]">Only show jobs/projects above this pulse match score</p>
                    </div>
                    <span className="text-sm font-semibold text-[#00A3FF]">{config.matchThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={config.matchThreshold}
                    onChange={e => updateConfig({ matchThreshold: Number(e.target.value) })}
                    className="w-full accent-[#00A3FF]"
                  />
                  <div className="mt-1 flex justify-between text-xs text-[#555555]">
                    <span>Show all</span>
                    <span>Only perfect matches</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* ANNOUNCEMENTS TAB */}
        {activeTab === 'announcements' && (
          <motion.div
            key="announcements"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-6"
          >
            {/* New Announcement */}
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <Bell className="h-5 w-5 text-[#00A3FF]" />
                <h3 className="text-base font-semibold text-[#e0e0e0]">New Announcement</h3>
              </div>
              <div className="flex gap-2">
                <input
                  value={newAnnouncement}
                  onChange={e => setNewAnnouncement(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addAnnouncement()}
                  placeholder="Type your announcement..."
                  className="flex-1 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-2.5 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none transition-colors focus:border-[rgba(0,163,255,0.4)]"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={addAnnouncement}
                  className="flex items-center gap-2 rounded-lg bg-[#00A3FF] px-5 py-2.5 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
                >
                  <Megaphone className="h-4 w-4" />
                  Broadcast
                </motion.button>
              </div>
            </GlassCard>

            {/* Existing Announcements */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-[#e0e0e0]">Active Broadcasts</h3>
              <div className="flex flex-col gap-3">
                {config.announcements.length === 0 ? (
                  <GlassCard className="flex flex-col items-center py-8">
                    <Megaphone className="mb-3 h-8 w-8 text-[#555555]" />
                    <p className="text-sm text-[#888888]">No announcements yet</p>
                    <p className="text-xs text-[#555555]">Create one above to broadcast to all users</p>
                  </GlassCard>
                ) : (
                  config.announcements.map(announcement => (
                    <GlassCard key={announcement.id} className="flex items-start gap-4">
                      <div
                        className="mt-0.5 h-2 w-2 shrink-0 rounded-full"
                        style={{
                          background: announcement.active ? '#00FF94' : '#555555',
                          boxShadow: announcement.active ? '0 0 8px rgba(0,255,148,0.4)' : 'none',
                        }}
                      />
                      <div className="flex-1">
                        <p className={`text-sm ${announcement.active ? 'text-[#e0e0e0]' : 'text-[#555555] line-through'}`}>
                          {announcement.text}
                        </p>
                        <p className="mt-1 text-xs text-[#555555]">{announcement.createdAt}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleAnnouncement(announcement.id)}
                          className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
                            announcement.active
                              ? 'bg-[rgba(0,255,148,0.1)] text-[#00FF94]'
                              : 'bg-[rgba(255,255,255,0.06)] text-[#555555]'
                          }`}
                        >
                          {announcement.active ? 'Active' : 'Paused'}
                        </button>
                        <button
                          onClick={() => removeAnnouncement(announcement.id)}
                          className="rounded-lg p-1.5 text-[#888888] transition-colors hover:bg-[rgba(255,68,68,0.1)] hover:text-[#ff4444]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </GlassCard>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
