import React, { useState, useMemo } from 'react';
import { 
  Github, 
  GitCommit, 
  GitBranch, 
  GitPullRequest, 
  Star, 
  GitFork, 
  Flame, 
  Calendar, 
  Activity, 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  Terminal, 
  Layers, 
  Sparkles,
  Filter
} from 'lucide-react';
import { GitHubUser, GitHubRepo, GitHubCommitEvent, ContributionDay, GitHubStats } from '../types';
import { developerProfile } from '../data/portfolioData';

interface GitHubContributionHubProps {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  events: GitHubCommitEvent[];
  matrixWeeks: ContributionDay[][];
  matrixDays: ContributionDay[];
  stats: GitHubStats;
}

export const GitHubContributionHub: React.FC<GitHubContributionHubProps> = ({
  user,
  repos,
  events,
  matrixWeeks,
  matrixDays,
  stats
}) => {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'heavy'>('all');
  const [repoSearch, setRepoSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [copiedClone, setCopiedClone] = useState<string | null>(null);

  // Month labels for the 52-week calendar
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const copyCloneCommand = (repoName: string) => {
    const cmd = `git clone https://github.com/${developerProfile.githubUsername}/${repoName}.git`;
    navigator.clipboard.writeText(cmd);
    setCopiedClone(repoName);
    setTimeout(() => setCopiedClone(null), 2500);
  };

  // Filtered repos
  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const matchesSearch = repo.name.toLowerCase().includes(repoSearch.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(repoSearch.toLowerCase()));
      const matchesLang = selectedLanguage === 'all' || 
        (repo.language && repo.language.toLowerCase() === selectedLanguage.toLowerCase());
      return matchesSearch && matchesLang;
    });
  }, [repos, repoSearch, selectedLanguage]);

  // Color mapping for contribution levels in Elegant Dark
  const getLevelColor = (level: number, isDimmed: boolean) => {
    if (isDimmed) return 'bg-[#121214]/40 border-white/5 opacity-30';
    switch (level) {
      case 1:
        return 'bg-[#2ECC71]/20 border-[#2ECC71]/30 text-[#2ECC71]';
      case 2:
        return 'bg-[#2ECC71]/45 border-[#2ECC71]/60 text-white';
      case 3:
        return 'bg-[#2ECC71]/75 border-[#2ECC71] text-black';
      case 4:
        return 'bg-[#2ECC71] border-[#2ECC71] text-black font-bold shadow-[0_0_8px_rgba(46,204,113,0.4)]';
      default:
        return 'bg-[#1a1a1c] border-white/5';
    }
  };

  return (
    <section id="github-hub" className="py-20 bg-[#080809] relative border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/3 w-[500px] h-[300px] bg-[#2ECC71]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[250px] bg-[#2ECC71]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Github className="w-3.5 h-3.5" />
              <span>Live GitHub Intelligence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              GitHub Contributions & Ecosystem
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Real-time engineering telemetry synced directly from{' '}
              <a 
                href={developerProfile.github}
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#2ECC71] hover:underline font-mono"
              >
                @{developerProfile.githubUsername}
              </a>.
            </p>
          </div>

          {/* Quick stats pills */}
          <div className="flex items-center gap-3">
            <a
              href={developerProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] text-white/90 text-xs font-mono font-medium border border-white/10 hover:border-white/20 transition-colors uppercase tracking-wider"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/40" />
            </a>
          </div>
        </div>

        {/* 1. KEY STATS DASHBOARD BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-[#2ECC71]/40 transition-all">
            <div className="flex items-center justify-between text-white/40 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-medium">TOTAL COMMITS</span>
              <Activity className="w-4 h-4 text-[#2ECC71]" />
            </div>
            <div className="text-3xl font-light text-white font-mono">
              {stats.totalContributions}
            </div>
            <span className="text-xs text-white/40 font-mono block mt-1">Across 365 Days</span>
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#2ECC71]/10 rounded-full blur-xl group-hover:bg-[#2ECC71]/20 transition-all" />
          </div>

          <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-[#E67E22]/40 transition-all">
            <div className="flex items-center justify-between text-white/40 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-medium">CURRENT STREAK</span>
              <Flame className="w-4 h-4 text-[#E67E22] animate-pulse" />
            </div>
            <div className="text-3xl font-light text-[#E67E22] font-mono">
              {stats.currentStreak} <span className="text-sm font-normal text-white/40">days</span>
            </div>
            <span className="text-xs text-white/40 font-mono block mt-1">Max Record: {stats.longestStreak} days</span>
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#E67E22]/10 rounded-full blur-xl group-hover:bg-[#E67E22]/20 transition-all" />
          </div>

          <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-white/30 transition-all">
            <div className="flex items-center justify-between text-white/40 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-medium">ACTIVE REPOSITORIES</span>
              <GitBranch className="w-4 h-4 text-white/80" />
            </div>
            <div className="text-3xl font-light text-white font-mono">
              {repos.length || stats.totalRepositories}
            </div>
            <span className="text-xs text-white/40 font-mono block mt-1">Java, React, IoT, Full Stack</span>
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-white/5 rounded-full blur-xl transition-all" />
          </div>

          <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-[#F1C40F]/40 transition-all">
            <div className="flex items-center justify-between text-white/40 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-medium">CONSISTENCY RATIO</span>
              <Calendar className="w-4 h-4 text-[#F1C40F]" />
            </div>
            <div className="text-3xl font-light text-white font-mono">
              {Math.round((stats.activeDaysCount / 365) * 100)}%
            </div>
            <span className="text-xs text-white/40 font-mono block mt-1">{stats.activeDaysCount} Active commit days</span>
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#F1C40F]/10 rounded-full blur-xl transition-all" />
          </div>

        </div>

        {/* 2. INTERACTIVE 365-DAY CONTRIBUTION MATRIX */}
        <div className="bg-white/[0.02] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
          
          {/* Header controls & Legend */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
            <div>
              <h3 className="font-semibold text-white text-base flex items-center gap-2">
                <span>365-Day Contribution Graph</span>
                <span className="text-xs font-mono font-normal text-[#2ECC71] bg-white/5 px-2 py-0.5 rounded border border-[#2ECC71]/30">
                  {stats.totalContributions} total commits
                </span>
              </h3>
              <p className="text-xs text-white/40 mt-0.5 font-light">
                Hover any node to inspect telemetry date & volume.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/40 font-mono mr-1">Filter:</span>
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all uppercase tracking-wider ${
                  selectedFilter === 'all' 
                    ? 'bg-white/10 text-[#2ECC71] border border-[#2ECC71]/40 font-bold' 
                    : 'bg-[#080809] text-white/50 hover:text-white border border-white/10'
                }`}
              >
                All Days
              </button>
              <button
                onClick={() => setSelectedFilter('active')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all uppercase tracking-wider ${
                  selectedFilter === 'active' 
                    ? 'bg-white/10 text-[#2ECC71] border border-[#2ECC71]/40 font-bold' 
                    : 'bg-[#080809] text-white/50 hover:text-white border border-white/10'
                }`}
              >
                Active Only
              </button>
              <button
                onClick={() => setSelectedFilter('heavy')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all uppercase tracking-wider ${
                  selectedFilter === 'heavy' 
                    ? 'bg-white/10 text-[#2ECC71] border border-[#2ECC71]/40 font-bold' 
                    : 'bg-[#080809] text-white/50 hover:text-white border border-white/10'
                }`}
              >
                High Intensity (3+)
              </button>
            </div>
          </div>

          {/* Matrix Grid Container */}
          <div className="overflow-x-auto pb-3">
            <div className="min-w-[800px] space-y-2">
              
              {/* Month Headers */}
              <div className="flex text-[11px] font-mono text-white/40 pl-8">
                {months.map((m, idx) => (
                  <div key={idx} className="flex-1 text-left">
                    {m}
                  </div>
                ))}
              </div>

              {/* Grid with 7 rows (days of week) and 52/53 columns */}
              <div className="flex gap-1.5">
                {/* Days of week labels */}
                <div className="flex flex-col justify-between text-[9px] font-mono text-white/30 py-1 pr-2 w-6">
                  <span>Sun</span>
                  <span>Tue</span>
                  <span>Thu</span>
                  <span>Sat</span>
                </div>

                {/* Weeks Columns */}
                <div className="flex gap-1.5 flex-1">
                  {matrixWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                      {week.map((day, dIdx) => {
                        if (!day.date) {
                          return (
                            <div
                              key={dIdx}
                              className="w-full aspect-square rounded-[2px] bg-transparent"
                            />
                          );
                        }

                        const isDimmed = 
                          (selectedFilter === 'active' && day.count === 0) ||
                          (selectedFilter === 'heavy' && day.count < 3);

                        const colorClass = getLevelColor(day.level, isDimmed);

                        return (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`w-full aspect-square rounded-[2px] border transition-all cursor-pointer hover:scale-125 hover:z-20 hover:border-white ${colorClass}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Tooltip & Legend Bar */}
          <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            
            {/* Live Hover Info */}
            <div className="min-h-[24px] flex items-center font-mono">
              {hoveredDay ? (
                <span className="text-white flex items-center gap-2 bg-[#080809] px-3 py-1 rounded-lg border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#2ECC71]"></span>
                  <strong className="text-[#2ECC71]">{hoveredDay.count} contributions</strong>
                  <span>on {hoveredDay.date} ({dayNames[hoveredDay.dayOfWeek]})</span>
                </span>
              ) : (
                <span className="text-white/40 italic">
                  Hover any date cell above to inspect activity details.
                </span>
              )}
            </div>

            {/* Level Legend */}
            <div className="flex items-center gap-2 font-mono text-[11px] text-white/40">
              <span>Less</span>
              <div className="w-3 h-3 rounded-[2px] bg-[#1a1a1c] border border-white/5" title="0 commits" />
              <div className="w-3 h-3 rounded-[2px] bg-[#2ECC71]/20 border border-[#2ECC71]/30" title="1-2 commits" />
              <div className="w-3 h-3 rounded-[2px] bg-[#2ECC71]/45 border border-[#2ECC71]/60" title="3-4 commits" />
              <div className="w-3 h-3 rounded-[2px] bg-[#2ECC71]/75 border border-[#2ECC71]" title="5-7 commits" />
              <div className="w-3 h-3 rounded-[2px] bg-[#2ECC71] border border-[#2ECC71]" title="8+ commits" />
              <span>More</span>
            </div>

          </div>

          {/* Language Breakdown Ribbon */}
          <div className="pt-4 border-t border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/40 uppercase tracking-widest text-[10px]">Language Distribution</span>
              <span className="text-[#2ECC71] text-[11px]">Polyglot Full Stack & Embedded Systems</span>
            </div>
            
            {/* Progress bar */}
            <div className="h-2 w-full rounded-full bg-[#121214] flex overflow-hidden border border-white/5">
              {stats.topLanguages.map((lang, i) => (
                <div
                  key={i}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  className="h-full transition-all"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Legend pills */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/70 pt-1">
              {stats.topLanguages.map((lang, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span>{lang.name}</span>
                  <span className="text-white/40 font-normal">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 3. LIVE REPOSITORY EXPLORER */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-light text-white flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-[#2ECC71]" />
                <span>Featured Repositories</span>
              </h3>
              <p className="text-xs text-white/40 mt-0.5 font-light">
                Inspect source code, clone commands, and architecture for key systems.
              </p>
            </div>

            {/* Search and Language Filters */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter repositories..."
                  value={repoSearch}
                  onChange={(e) => setRepoSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#2ECC71] font-mono w-44 sm:w-56"
                />
              </div>

              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-white/80 font-mono focus:outline-none focus:border-[#2ECC71]"
              >
                <option value="all" className="bg-[#080809] text-white">All Languages</option>
                <option value="java" className="bg-[#080809] text-white">Java</option>
                <option value="javascript" className="bg-[#080809] text-white">JavaScript</option>
              </select>
            </div>
          </div>

          {/* Repos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredRepos.map((repo) => {
              const isHolo = repo.name.includes('Holosense');
              const isPatent = repo.name.includes('smartcivickiosk');
              const isChat = repo.name.includes('Chat');
              const isCrm = repo.name.includes('FUTURE');

              return (
                <div
                  key={repo.id}
                  className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    
                    {/* Repo Title & Badges */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-white/5 rounded-lg border border-white/5">
                          <Github className="w-3.5 h-3.5 text-[#2ECC71]" />
                        </div>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-white font-mono text-sm hover:text-[#2ECC71] transition-colors truncate"
                          title={repo.name}
                        >
                          {repo.name}
                        </a>
                      </div>

                      {/* Special Tags */}
                      {isHolo && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-white/5 text-[#F1C40F] border border-[#F1C40F]/30 font-semibold">
                          IIT Madras Finalist
                        </span>
                      )}
                      {isPatent && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 font-semibold">
                          Patent Filed
                        </span>
                      )}
                      {isChat && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-white/5 text-white/80 border border-white/10 font-semibold">
                          Codec Internship
                        </span>
                      )}
                      {isCrm && (
                        <span className="shrink-0 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-white/5 text-white/80 border border-white/10 font-semibold">
                          Codec Internship
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-white/60 leading-relaxed line-clamp-3 font-light">
                      {repo.description || 'Full stack repository by Sowdeeswari K.'}
                    </p>

                    {/* Topics / Tags */}
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {repo.topics.slice(0, 4).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/5 text-white/50 border border-white/5"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>

                  {/* Footer Bar: Metrics & Actions */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                    
                    {/* Language & Stats */}
                    <div className="flex items-center gap-3 text-white/50 font-mono text-[11px]">
                      {repo.language && (
                        <span className="flex items-center gap-1">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor:
                                repo.language === 'Java' ? '#b07219' :
                                repo.language === 'JavaScript' ? '#f7df1e' : '#2ECC71'
                            }}
                          />
                          <span>{repo.language}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#F1C40F]" />
                        <span>{repo.stargazers_count}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3 h-3 text-white/40" />
                        <span>{repo.forks_count}</span>
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => copyCloneCommand(repo.name)}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/10 text-white/70 font-mono text-[10px] uppercase tracking-wider border border-white/10 flex items-center gap-1 transition-colors"
                        title="Copy git clone command"
                      >
                        {copiedClone === repo.name ? (
                          <>
                            <Check className="w-3 h-3 text-[#2ECC71]" />
                            <span className="text-[#2ECC71] font-semibold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>clone</span>
                          </>
                        )}
                      </button>

                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-[#2ECC71]/10 hover:bg-[#2ECC71]/20 text-[#2ECC71] font-mono text-[10px] uppercase tracking-wider border border-[#2ECC71]/30 flex items-center gap-1 transition-colors"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-white/[0.03] hover:bg-white/10 text-white/70 border border-white/10 transition-colors"
                        title="Open on GitHub"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* 4. REAL-TIME GIT ACTIVITY STREAM */}
        <div className="bg-white/[0.02] rounded-2xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h4 className="font-semibold text-white text-xs flex items-center gap-2 font-mono uppercase tracking-widest">
              <GitCommit className="w-4 h-4 text-[#2ECC71]" />
              <span>Recent Commit Activity Feed</span>
            </h4>
            <span className="text-[10px] text-white/40 font-mono">Synchronized with GitHub Event Log</span>
          </div>

          <div className="space-y-2.5">
            {events.slice(0, 4).map((evt) => {
              const commit = evt.payload?.commits?.[0];
              const repoCleanName = evt.repo.name.replace(`${developerProfile.githubUsername}/`, '');

              return (
                <div
                  key={evt.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-[#080809] border border-white/5 font-mono text-xs hover:border-white/15 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[#2ECC71] border border-[#2ECC71]/20 text-[10px] shrink-0">
                      {commit ? commit.sha.substring(0, 7) : 'commit'}
                    </span>
                    <span className="text-white/80 truncate max-w-md sm:max-w-lg font-light">
                      {commit ? commit.message : `Pushed update to ${repoCleanName}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-white/40 text-[11px] shrink-0 self-end sm:self-auto">
                    <span className="text-white/70 font-medium">{repoCleanName}</span>
                    <span>•</span>
                    <span>{new Date(evt.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
