import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GitHubContributionHub } from './components/GitHubContributionHub';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { PatentAndAchievements } from './components/PatentAndAchievements';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ResumeModal } from './components/ResumeModal';
import { 
  fetchGitHubUserData, 
  fetchGitHubRepos, 
  fetchGitHubEvents, 
  generateContributionMatrix 
} from './services/githubService';
import { GitHubUser, GitHubRepo, GitHubCommitEvent, ContributionDay, GitHubStats } from './types';
import { Terminal, FileText, Sparkles } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubCommitEvent[]>([]);
  const [matrixWeeks, setMatrixWeeks] = useState<ContributionDay[][]>([]);
  const [matrixDays, setMatrixDays] = useState<ContributionDay[]>([]);
  const [stats, setStats] = useState<GitHubStats>({
    totalContributions: 418,
    currentStreak: 9,
    longestStreak: 24,
    totalRepositories: 12,
    totalStars: 48,
    totalForks: 14,
    activeDaysCount: 184,
    busiestMonth: 'Jan - Mar',
    topLanguages: [
      { name: 'JavaScript', percentage: 46, color: '#f7df1e' },
      { name: 'Java', percentage: 34, color: '#b07219' },
      { name: 'HTML / CSS', percentage: 12, color: '#e34c26' },
      { name: 'C / Embedded', percentage: 8, color: '#555555' }
    ]
  });

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Load GitHub telemetry
  useEffect(() => {
    async function loadGitHubData() {
      const [u, r, e] = await Promise.all([
        fetchGitHubUserData(),
        fetchGitHubRepos(),
        fetchGitHubEvents()
      ]);
      setUser(u);
      setRepos(r);
      setEvents(e);

      const matrix = generateContributionMatrix(e);
      setMatrixWeeks(matrix.weeks);
      setMatrixDays(matrix.days);
      setStats(matrix.stats);
    }
    loadGitHubData();
  }, []);

  // Keyboard shortcut listener: Ctrl+K or `~` to toggle terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      } else if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Active section scroll spy
  useEffect(() => {
    const sectionIds = ['hero', 'github-hub', 'projects', 'experience', 'achievements', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#080809] text-[#F0F0F0] selection:bg-[#2ECC71]/30 selection:text-[#2ECC71]">
      
      {/* Top Sticky Header */}
      <Navbar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content */}
      <main>
        <Hero
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
          totalContributions={stats.totalContributions}
        />

        <GitHubContributionHub
          user={user}
          repos={repos}
          events={events}
          matrixWeeks={matrixWeeks}
          matrixDays={matrixDays}
          stats={stats}
        />

        <ProjectsSection />

        <ExperienceTimeline />

        <PatentAndAchievements />

        <SkillsSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          onClick={() => setIsTerminalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121214]/90 hover:bg-[#1a1a1c] text-[#2ECC71] font-mono text-xs border border-[#2ECC71]/30 shadow-2xl backdrop-blur-md transition-all hover:scale-105"
          title="Open Terminal (Ctrl + K)"
        >
          <Terminal className="w-4 h-4" />
          <span className="hidden sm:inline">CLI (~ / Ctrl+K)</span>
        </button>

        <button
          onClick={() => setIsResumeOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2ECC71] hover:bg-[#27ae60] text-black font-semibold text-xs tracking-wider uppercase shadow-2xl transition-all hover:scale-105"
          title="View Resume Document"
        >
          <FileText className="w-4 h-4" />
          <span className="hidden sm:inline">Resume</span>
        </button>
      </div>

      {/* Interactive CLI Terminal Modal */}
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* Resume View / Print / Copy Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
