"use client"

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, SlidersHorizontal, MapPin, Clock, Users, Bookmark, BookmarkCheck,
  Zap, Info, ChevronDown, X, Sparkles, ArrowUpRight, DollarSign, BriefcaseBusiness,
  Flame, TrendingUp
} from 'lucide-react'
import { GlassCard } from './glass-card'
import { useAevora } from '@/hooks/use-aevora'
import type { Job, JobCategory, JobDuration } from '@/lib/store'

const ALL_CATEGORIES: JobCategory[] = ['NLP', 'Computer Vision', 'MLOps', 'Data Engineering', 'Generative AI', 'Robotics', 'Research']
const ALL_DURATIONS: JobDuration[] = ['Short-term', 'Mid-term', 'Long-term', 'Ongoing']
const ALL_LOCATIONS = ['Remote', 'Hybrid', 'On-site'] as const

type SortOption = 'match' | 'budget-high' | 'budget-low' | 'newest' | 'applicants'

export function JobSearch() {
  const { state, update } = useAevora()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<JobCategory[]>([])
  const [selectedDurations, setSelectedDurations] = useState<JobDuration[]>([])
  const [selectedLocations, setSelectedLocations] = useState<string[]>([])
  const [budgetRange, setBudgetRange] = useState<[number, number]>([0, 50000])
  const [sortBy, setSortBy] = useState<SortOption>('match')
  const [showFilters, setShowFilters] = useState(false)
  const [expandedJob, setExpandedJob] = useState<string | null>(null)
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const jobs = state.jobs || []

  const toggleCategory = (cat: JobCategory) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const toggleDuration = (dur: JobDuration) => {
    setSelectedDurations(prev =>
      prev.includes(dur) ? prev.filter(d => d !== dur) : [...prev, dur]
    )
  }

  const toggleLocation = (loc: string) => {
    setSelectedLocations(prev =>
      prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]
    )
  }

  const toggleSaved = (jobId: string) => {
    const updatedJobs = jobs.map(j =>
      j.id === jobId ? { ...j, saved: !j.saved } : j
    )
    update({ jobs: updatedJobs })
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedDurations([])
    setSelectedLocations([])
    setBudgetRange([0, 50000])
    setSearchQuery('')
    setShowSavedOnly(false)
  }

  const activeFilterCount = selectedCategories.length + selectedDurations.length + selectedLocations.length + (showSavedOnly ? 1 : 0)

  const filteredJobs = useMemo(() => {
    let result = [...jobs]

    if (showSavedOnly) {
      result = result.filter(j => j.saved)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some(s => s.toLowerCase().includes(q))
      )
    }

    if (selectedCategories.length > 0) {
      result = result.filter(j => selectedCategories.includes(j.category))
    }

    if (selectedDurations.length > 0) {
      result = result.filter(j => selectedDurations.includes(j.duration))
    }

    if (selectedLocations.length > 0) {
      result = result.filter(j => selectedLocations.includes(j.location))
    }

    result = result.filter(j => j.budgetMax >= budgetRange[0] && j.budgetMin <= budgetRange[1])

    switch (sortBy) {
      case 'match':
        result.sort((a, b) => b.matchScore - a.matchScore)
        break
      case 'budget-high':
        result.sort((a, b) => b.budgetMax - a.budgetMax)
        break
      case 'budget-low':
        result.sort((a, b) => a.budgetMin - b.budgetMin)
        break
      case 'newest':
        result.sort((a, b) => {
          const parseTime = (t: string) => {
            if (t.includes('h')) return parseInt(t)
            if (t.includes('d')) return parseInt(t) * 24
            return 999
          }
          return parseTime(a.postedAt) - parseTime(b.postedAt)
        })
        break
      case 'applicants':
        result.sort((a, b) => a.applicants - b.applicants)
        break
    }

    return result
  }, [jobs, searchQuery, selectedCategories, selectedDurations, selectedLocations, budgetRange, sortBy, showSavedOnly])

  const matchColor = (score: number) =>
    score >= 85 ? '#00FF94' : score >= 60 ? '#00A3FF' : '#888888'

  const urgentJobs = jobs.filter(j => j.urgent)
  const avgMatch = jobs.length > 0 ? Math.round(jobs.reduce((a, j) => a + j.matchScore, 0) / jobs.length) : 0

  return (
    <div className="flex flex-col gap-6">
      {/* Summary strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <GlassCard className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
            <BriefcaseBusiness className="h-4 w-4 text-[#00A3FF]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#888888]">Open Jobs</p>
            <p className="text-lg font-bold text-[#e0e0e0]">{jobs.length}</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,255,148,0.1)]">
            <TrendingUp className="h-4 w-4 text-[#00FF94]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#888888]">Avg Match</p>
            <p className="text-lg font-bold text-[#00FF94]">{avgMatch}%</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(255,68,68,0.1)]">
            <Flame className="h-4 w-4 text-[#ff4444]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#888888]">Urgent</p>
            <p className="text-lg font-bold text-[#e0e0e0]">{urgentJobs.length}</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(0,163,255,0.1)]">
            <BookmarkCheck className="h-4 w-4 text-[#00A3FF]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#888888]">Saved</p>
            <p className="text-lg font-bold text-[#e0e0e0]">{jobs.filter(j => j.saved).length}</p>
          </div>
        </GlassCard>
      </div>

      {/* Search & filter bar */}
      <GlassCard className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, skill, or company..."
              className="w-full rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] py-2.5 pl-10 pr-4 text-sm text-[#e0e0e0] placeholder-[#555555] outline-none transition-all focus:border-[rgba(0,163,255,0.3)] focus:bg-[rgba(255,255,255,0.05)]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#e0e0e0]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] py-2.5 pl-3 pr-8 text-sm text-[#e0e0e0] outline-none transition-all focus:border-[rgba(0,163,255,0.3)]"
            >
              <option value="match">Best Match</option>
              <option value="budget-high">Highest Budget</option>
              <option value="budget-low">Lowest Budget</option>
              <option value="newest">Most Recent</option>
              <option value="applicants">Least Applicants</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#888888]" />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all ${
              showFilters || activeFilterCount > 0
                ? 'border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.08)] text-[#00A3FF]'
                : 'border-[rgba(255,255,255,0.06)] text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#00A3FF] text-[10px] font-bold text-[#050505]">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Saved toggle */}
          <button
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all ${
              showSavedOnly
                ? 'border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.08)] text-[#00A3FF]'
                : 'border-[rgba(255,255,255,0.06)] text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            Saved
          </button>
        </div>

        {/* Expandable filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-4 border-t border-[rgba(255,255,255,0.06)] pt-4">
                {/* Categories */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#888888]">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                          selectedCategories.includes(cat)
                            ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF] ring-1 ring-[rgba(0,163,255,0.3)]'
                            : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#888888]">Duration</p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_DURATIONS.map(dur => (
                      <button
                        key={dur}
                        onClick={() => toggleDuration(dur)}
                        className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                          selectedDurations.includes(dur)
                            ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF] ring-1 ring-[rgba(0,163,255,0.3)]'
                            : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#888888]">Location</p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_LOCATIONS.map(loc => (
                      <button
                        key={loc}
                        onClick={() => toggleLocation(loc)}
                        className={`rounded-lg px-3 py-1.5 text-xs transition-all ${
                          selectedLocations.includes(loc)
                            ? 'bg-[rgba(0,163,255,0.15)] text-[#00A3FF] ring-1 ring-[rgba(0,163,255,0.3)]'
                            : 'bg-[rgba(255,255,255,0.04)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear filters */}
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="self-start text-xs text-[#888888] underline underline-offset-2 hover:text-[#e0e0e0]"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#888888]">
          Showing <span className="font-medium text-[#e0e0e0]">{filteredJobs.length}</span> of {jobs.length} jobs
        </p>
        {searchQuery && (
          <p className="text-xs text-[#888888]">
            {'Results for "'}<span className="text-[#00A3FF]">{searchQuery}</span>{'"'}
          </p>
        )}
      </div>

      {/* Job listings */}
      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filteredJobs.map((job, index) => (
            <JobCard
              key={job.id}
              job={job}
              index={index}
              isExpanded={expandedJob === job.id}
              onToggle={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
              onToggleSaved={() => toggleSaved(job.id)}
              matchColor={matchColor}
            />
          ))}
        </AnimatePresence>

        {filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 py-16"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(255,255,255,0.04)]">
              <Search className="h-6 w-6 text-[#888888]" />
            </div>
            <p className="text-sm text-[#888888]">No jobs match your criteria</p>
            <button
              onClick={clearFilters}
              className="text-xs text-[#00A3FF] underline underline-offset-2"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}


interface JobCardProps {
  job: Job
  index: number
  isExpanded: boolean
  onToggle: () => void
  onToggleSaved: () => void
  matchColor: (score: number) => string
}

function JobCard({ job, index, isExpanded, onToggle, onToggleSaved, matchColor }: JobCardProps) {
  const color = matchColor(job.matchScore)
  const circumference = 2 * Math.PI * 34
  const dashOffset = circumference - (job.matchScore / 100) * circumference

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
    >
      <div
        className="glass-card group relative overflow-hidden rounded-2xl transition-all hover:border-[rgba(255,255,255,0.12)]"
        style={{
          borderLeft: job.urgent ? '2px solid #ff4444' : undefined,
        }}
      >
        {/* Subtle match glow on hover */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-20"
          style={{ background: color }}
        />

        <div className="flex gap-5 p-5">
          {/* Match ring */}
          <div className="hidden shrink-0 flex-col items-center gap-1 sm:flex">
            <div className="relative flex h-[76px] w-[76px] items-center justify-center">
              <div
                className="absolute inset-0 rounded-full opacity-20 blur-lg"
                style={{ background: `radial-gradient(circle, ${color}, transparent)` }}
              />
              <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                <motion.circle
                  cx="40" cy="40" r="34"
                  fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.06 }}
                  style={{ filter: `drop-shadow(0 0 6px ${color})` }}
                />
              </svg>
              <div className="relative flex flex-col items-center">
                <span className="text-lg font-bold leading-none" style={{ color }}>{job.matchScore}</span>
                <span className="text-[8px] uppercase tracking-widest text-[#888888]">match</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  {job.urgent && (
                    <span className="flex items-center gap-1 rounded-md bg-[rgba(255,68,68,0.12)] px-1.5 py-0.5 text-[10px] font-medium text-[#ff4444]">
                      <Flame className="h-2.5 w-2.5" />
                      Urgent
                    </span>
                  )}
                  <span className="rounded-md bg-[rgba(0,163,255,0.1)] px-2 py-0.5 text-[10px] font-medium text-[#00A3FF]">
                    {job.category}
                  </span>
                  <span className="rounded-md bg-[rgba(255,255,255,0.04)] px-2 py-0.5 text-[10px] text-[#888888]">
                    {job.duration}
                  </span>

                  {/* Mobile match badge */}
                  <span
                    className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold sm:hidden"
                    style={{ background: `${color}15`, color }}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {job.matchScore}% Match
                  </span>
                </div>

                <button
                  onClick={onToggle}
                  className="text-left text-base font-semibold text-[#e0e0e0] transition-colors hover:text-[#00A3FF]"
                >
                  {job.title}
                </button>

                <div className="mt-1 flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-xs text-[#888888]">
                    <div
                      className="flex h-4 w-4 items-center justify-center rounded text-[8px] font-bold text-[#e0e0e0]"
                      style={{ background: 'rgba(0,163,255,0.15)' }}
                    >
                      {job.companyInitial}
                    </div>
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[#888888]">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                  </span>
                </div>
              </div>

              {/* Budget & actions */}
              <div className="flex shrink-0 flex-col items-end gap-2">
                <p className="text-right text-sm font-bold text-[#e0e0e0]">
                  ${job.budgetMin.toLocaleString()} - ${job.budgetMax.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-[11px] text-[#888888]">
                    <Users className="h-3 w-3" />
                    {job.applicants}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-[#888888]">
                    <Clock className="h-3 w-3" />
                    {job.postedAt}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onToggleSaved(); }}
                    className="transition-colors hover:text-[#00A3FF]"
                    aria-label={job.saved ? 'Unsave job' : 'Save job'}
                  >
                    {job.saved ? (
                      <BookmarkCheck className="h-4 w-4 text-[#00A3FF]" />
                    ) : (
                      <Bookmark className="h-4 w-4 text-[#888888]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5">
              {job.skills.map(skill => (
                <span
                  key={skill}
                  className="rounded-md bg-[rgba(255,255,255,0.04)] px-2 py-1 text-[11px] text-[#888888]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Expanded details */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-3 border-t border-[rgba(255,255,255,0.06)] pt-3">
                    <p className="text-sm leading-relaxed text-[#888888]">{job.description}</p>

                    {/* AI match insight */}
                    <div
                      className="flex items-start gap-2.5 rounded-xl p-3"
                      style={{
                        background: `linear-gradient(135deg, ${color}08, ${color}04)`,
                        border: `1px solid ${color}20`,
                      }}
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color }} />
                      <div>
                        <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wider" style={{ color }}>
                          Pulse Match Insight
                        </p>
                        <p className="text-xs leading-relaxed text-[#888888]">{job.matchInsight}</p>
                      </div>
                    </div>

                    {/* Apply button */}
                    <div className="flex items-center gap-3">
                      <button
                        className="flex items-center gap-2 rounded-xl bg-[#00A3FF] px-5 py-2.5 text-sm font-medium text-[#050505] transition-all hover:brightness-110"
                      >
                        Apply Now
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={onToggleSaved}
                        className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all ${
                          job.saved
                            ? 'border-[rgba(0,163,255,0.3)] bg-[rgba(0,163,255,0.08)] text-[#00A3FF]'
                            : 'border-[rgba(255,255,255,0.08)] text-[#888888] hover:text-[#e0e0e0]'
                        }`}
                      >
                        {job.saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                        {job.saved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expand toggle */}
            {!isExpanded && (
              <button
                onClick={onToggle}
                className="flex items-center gap-1 self-start text-xs text-[#888888] transition-colors hover:text-[#00A3FF]"
              >
                <Info className="h-3 w-3" />
                View details & AI insight
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
