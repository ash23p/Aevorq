"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Search, ChevronDown, ChevronUp, Star, Calendar,
  Briefcase, DollarSign, TrendingUp, Filter, UserCheck, UserX,
  Clock, Award, ExternalLink, Eye, EyeOff
} from 'lucide-react'
import { GlassCard } from './glass-card'
import { type Member, type MemberWork } from '@/lib/store'

type MemberFilter = 'all' | 'active' | 'inactive' | 'freelancer' | 'client'
type SortBy = 'name' | 'earnings' | 'rating' | 'joined' | 'projects'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          className="h-3 w-3"
          style={{
            fill: star <= Math.round(rating) ? '#00FF94' : 'transparent',
            color: star <= Math.round(rating) ? '#00FF94' : '#555555',
          }}
        />
      ))}
      <span className="ml-1 text-xs text-[#888888]">{rating > 0 ? rating.toFixed(1) : 'N/A'}</span>
    </div>
  )
}

function WorkHistoryItem({ work }: { work: MemberWork }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)] p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-sm font-medium text-[#e0e0e0]">{work.projectTitle}</p>
          <p className="mt-0.5 text-xs text-[#888888]">{work.clientName} - {work.role}</p>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 text-xs"
          style={{
            background: work.status === 'completed'
              ? 'rgba(0,255,148,0.1)'
              : work.status === 'in-progress'
                ? 'rgba(0,163,255,0.1)'
                : 'rgba(255,68,68,0.1)',
            color: work.status === 'completed'
              ? '#00FF94'
              : work.status === 'in-progress'
                ? '#00A3FF'
                : '#ff4444',
          }}
        >
          {work.status}
        </span>
      </div>
      <div className="flex items-center gap-4">
        {work.earnings > 0 && (
          <span className="text-xs text-[#00FF94]">${work.earnings.toLocaleString()}</span>
        )}
        {work.completedAt && (
          <span className="flex items-center gap-1 text-xs text-[#555555]">
            <Calendar className="h-3 w-3" />
            {work.completedAt}
          </span>
        )}
        {work.rating && (
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3" style={{ fill: '#00FF94', color: '#00FF94' }} />
            <span className="text-xs text-[#888888]">{work.rating}</span>
          </div>
        )}
      </div>
      {work.feedback && (
        <p className="text-xs leading-relaxed text-[#555555] italic">
          {'"'}{work.feedback}{'"'}
        </p>
      )}
    </div>
  )
}

function MemberCard({ member }: { member: Member }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <GlassCard className="flex flex-col gap-0 p-0">
      {/* Main Row */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-4 p-4 text-left transition-colors hover:bg-[rgba(255,255,255,0.02)]"
      >
        {/* Avatar */}
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
          style={{
            background: member.role === 'freelancer'
              ? 'linear-gradient(135deg, rgba(0,163,255,0.2), rgba(0,163,255,0.05))'
              : 'linear-gradient(135deg, rgba(0,255,148,0.2), rgba(0,255,148,0.05))',
            color: member.role === 'freelancer' ? '#00A3FF' : '#00FF94',
          }}
        >
          {member.avatar}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-[#e0e0e0]">{member.name}</p>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider"
              style={{
                background: member.status === 'active'
                  ? 'rgba(0,255,148,0.1)'
                  : member.status === 'inactive'
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(255,68,68,0.1)',
                color: member.status === 'active'
                  ? '#00FF94'
                  : member.status === 'inactive'
                    ? '#888888'
                    : '#ff4444',
              }}
            >
              {member.status}
            </span>
            {member.source === 'onboarded' && (
              <span className="rounded-full bg-[rgba(0,163,255,0.1)] px-2 py-0.5 text-[10px] text-[#00A3FF]">
                New
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-[#888888]">
            {member.role === 'freelancer' ? 'Freelancer' : member.role === 'client' ? 'Client' : 'Admin'} - {member.tier}
          </p>
        </div>

        {/* Stats */}
        <div className="hidden items-center gap-6 md:flex">
          <div className="text-right">
            <p className="text-xs text-[#555555]">Earnings</p>
            <p className="text-sm font-semibold text-[#00FF94]">
              ${member.totalEarnings.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#555555]">Projects</p>
            <p className="text-sm font-semibold text-[#e0e0e0]">{member.totalProjects}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#555555]">Rating</p>
            <StarRating rating={member.rating} />
          </div>
        </div>

        {/* Expand icon */}
        <div className="text-[#555555]">
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-[rgba(255,255,255,0.06)] p-4">
              {/* Bio + Details */}
              <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-medium text-[#888888]">Bio</p>
                  <p className="text-sm leading-relaxed text-[#e0e0e0]">
                    {member.bio || 'No bio provided.'}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#888888]">
                    <Calendar className="h-3.5 w-3.5 text-[#555555]" />
                    Joined: {member.joinedAt}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#888888]">
                    <Clock className="h-3.5 w-3.5 text-[#555555]" />
                    Last active: {member.lastActiveAt}
                  </div>
                  {member.email && (
                    <div className="flex items-center gap-2 text-xs text-[#888888]">
                      <ExternalLink className="h-3.5 w-3.5 text-[#555555]" />
                      {member.email}
                    </div>
                  )}
                </div>
              </div>

              {/* Skills */}
              {member.skills.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 text-xs font-medium text-[#888888]">Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map(skill => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[rgba(0,163,255,0.08)] px-2.5 py-1 text-xs text-[#00A3FF]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile Stats */}
              <div className="mb-4 grid grid-cols-3 gap-3 md:hidden">
                <div className="rounded-lg bg-[rgba(255,255,255,0.03)] p-2.5 text-center">
                  <p className="text-xs text-[#555555]">Earnings</p>
                  <p className="text-sm font-semibold text-[#00FF94]">${member.totalEarnings.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-[rgba(255,255,255,0.03)] p-2.5 text-center">
                  <p className="text-xs text-[#555555]">Projects</p>
                  <p className="text-sm font-semibold text-[#e0e0e0]">{member.totalProjects}</p>
                </div>
                <div className="rounded-lg bg-[rgba(255,255,255,0.03)] p-2.5 text-center">
                  <p className="text-xs text-[#555555]">Rating</p>
                  <p className="text-sm font-semibold text-[#e0e0e0]">{member.rating > 0 ? member.rating.toFixed(1) : 'N/A'}</p>
                </div>
              </div>

              {/* Work History */}
              <div>
                <p className="mb-3 text-xs font-medium text-[#888888]">
                  Work History ({member.workHistory.length})
                </p>
                {member.workHistory.length === 0 ? (
                  <p className="text-xs text-[#555555]">No work history yet.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {member.workHistory.map(work => (
                      <WorkHistoryItem key={work.id} work={work} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export function MembersTab({ members }: { members: Member[] }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<MemberFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('joined')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = members
    .filter(m => {
      if (search) {
        const q = search.toLowerCase()
        return (
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.skills.some(s => s.toLowerCase().includes(q)) ||
          m.role.toLowerCase().includes(q)
        )
      }
      return true
    })
    .filter(m => {
      if (filter === 'active') return m.status === 'active'
      if (filter === 'inactive') return m.status === 'inactive' || m.status === 'suspended'
      if (filter === 'freelancer') return m.role === 'freelancer'
      if (filter === 'client') return m.role === 'client'
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name)
        case 'earnings': return b.totalEarnings - a.totalEarnings
        case 'rating': return b.rating - a.rating
        case 'projects': return b.totalProjects - a.totalProjects
        case 'joined': return new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
        default: return 0
      }
    })

  const activeCount = members.filter(m => m.status === 'active').length
  const totalEarnings = members.reduce((sum, m) => sum + m.totalEarnings, 0)
  const totalProjectsDone = members.reduce((sum, m) => sum + m.workHistory.filter(w => w.status === 'completed').length, 0)
  const avgRating = members.filter(m => m.rating > 0).reduce((sum, m, _, arr) => sum + m.rating / arr.length, 0)
  const freelancerCount = members.filter(m => m.role === 'freelancer').length
  const clientCount = members.filter(m => m.role === 'client').length
  const onboardedCount = members.filter(m => m.source === 'onboarded').length

  return (
    <motion.div
      key="members"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex flex-col gap-6"
    >
      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
              <Users className="h-5 w-5 text-[#00A3FF]" />
            </div>
            <div>
              <p className="text-xs text-[#888888]">Total Members</p>
              <p className="text-xl font-bold text-[#e0e0e0]">{members.length}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-[#555555]">{activeCount} active, {onboardedCount} onboarded</p>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
              <DollarSign className="h-5 w-5 text-[#00FF94]" />
            </div>
            <div>
              <p className="text-xs text-[#888888]">Member Earnings</p>
              <p className="text-xl font-bold text-[#00FF94]">${totalEarnings.toLocaleString()}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-[#555555]">Across all members</p>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
              <Briefcase className="h-5 w-5 text-[#00A3FF]" />
            </div>
            <div>
              <p className="text-xs text-[#888888]">Work Completed</p>
              <p className="text-xl font-bold text-[#e0e0e0]">{totalProjectsDone}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-[#555555]">{freelancerCount} freelancers, {clientCount} clients</p>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
              <Award className="h-5 w-5 text-[#00FF94]" />
            </div>
            <div>
              <p className="text-xs text-[#888888]">Avg Rating</p>
              <p className="text-xl font-bold text-[#e0e0e0]">{avgRating > 0 ? avgRating.toFixed(1) : 'N/A'}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-[#555555]">From completed work</p>
        </GlassCard>
      </div>

      {/* Search + Filter Bar */}
      <GlassCard className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search members by name, email, or skill..."
              className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] py-2.5 pl-10 pr-4 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none transition-colors focus:border-[rgba(0,163,255,0.3)]"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all ${
              showFilters
                ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF]'
                : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-3 border-t border-[rgba(255,255,255,0.06)] pt-4">
                {/* Status Filter */}
                <div>
                  <p className="mb-2 text-xs font-medium text-[#888888]">Filter by</p>
                  <div className="flex flex-wrap gap-2">
                    {([
                      { id: 'all', label: 'All Members' },
                      { id: 'active', label: 'Active' },
                      { id: 'inactive', label: 'Inactive' },
                      { id: 'freelancer', label: 'Freelancers' },
                      { id: 'client', label: 'Clients' },
                    ] as { id: MemberFilter; label: string }[]).map(f => (
                      <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                          filter === f.id
                            ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF]'
                            : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <p className="mb-2 text-xs font-medium text-[#888888]">Sort by</p>
                  <div className="flex flex-wrap gap-2">
                    {([
                      { id: 'joined', label: 'Join Date' },
                      { id: 'name', label: 'Name' },
                      { id: 'earnings', label: 'Earnings' },
                      { id: 'rating', label: 'Rating' },
                      { id: 'projects', label: 'Projects' },
                    ] as { id: SortBy; label: string }[]).map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSortBy(s.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                          sortBy === s.id
                            ? 'bg-[rgba(0,255,148,0.12)] text-[#00FF94]'
                            : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Member List */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-[#888888]">
            Showing {filtered.length} of {members.length} members
          </p>
        </div>
        {filtered.length === 0 ? (
          <GlassCard className="flex flex-col items-center py-12">
            <Users className="mb-3 h-10 w-10 text-[#555555]" />
            <p className="text-sm text-[#888888]">No members found</p>
            <p className="mt-1 text-xs text-[#555555]">Try adjusting your search or filters</p>
          </GlassCard>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map(member => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
