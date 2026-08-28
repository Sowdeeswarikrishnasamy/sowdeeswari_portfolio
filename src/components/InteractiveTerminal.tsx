import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Sparkles, CornerDownLeft, ShieldCheck } from 'lucide-react';
import { developerProfile, projectsData, experienceData, patentData, achievementsData } from '../data/portfolioData';
import confetti from 'canvas-confetti';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-white/80 font-mono font-light">
          <p className="text-[#2ECC71] font-semibold">
            ⚡ Welcome to Sowdeeswari K's Interactive Developer Terminal (v2.6.0)
          </p>
          <p className="text-xs text-white/50">
            Type <span className="text-[#2ECC71] font-medium">help</span> to list available commands or explore projects, patent, and GitHub telemetry.
          </p>
        </div>
      )
    }
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandList, setCommandList] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    setCommandList(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-[#2ECC71] font-medium uppercase tracking-wider">Available System Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-white/70">
              <div><span className="text-[#2ECC71] font-medium">whoami / bio</span> - Developer summary & academics</div>
              <div><span className="text-[#2ECC71] font-medium">github / matrix</span> - GitHub profile & contributions</div>
              <div><span className="text-[#2ECC71] font-medium">projects</span> - Flagship projects & repositories</div>
              <div><span className="text-[#2ECC71] font-medium">experience</span> - Internship & industrial training</div>
              <div><span className="text-[#2ECC71] font-medium">patent</span> - AI-Powered Complaint Patent</div>
              <div><span className="text-[#2ECC71] font-medium">awards</span> - IIT Madras & Suvidha Hackathons</div>
              <div><span className="text-[#2ECC71] font-medium">skills</span> - Full-stack & hardware stack</div>
              <div><span className="text-[#2ECC71] font-medium">contact</span> - Email, phone & LinkedIn</div>
              <div><span className="text-[#2ECC71] font-medium">sudo hire</span> - Direct candidate hiring action</div>
              <div><span className="text-[#2ECC71] font-medium">clear</span> - Clear terminal window</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
      case 'bio':
        output = (
          <div className="space-y-1 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">{developerProfile.name} • {developerProfile.role}</p>
            <p>🎓 {developerProfile.educationSummary}</p>
            <p>📍 {developerProfile.location}</p>
            <p className="text-white/50 mt-1">{developerProfile.bio}</p>
          </div>
        );
        break;

      case 'github':
      case 'matrix':
        output = (
          <div className="space-y-1.5 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">GitHub Telemetry for @{developerProfile.githubUsername}:</p>
            <p>• URL: <a href={developerProfile.github} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{developerProfile.github}</a></p>
            <p>• Annual Contributions: <strong className="text-white font-medium">400+ commits</strong> across Java, JS, HTML/CSS, Embedded C</p>
            <p>• Featured Repos: Holosense-global-server, Real-Time-Secure-Chat, smartcivickiosk_suvidha, FUTURE_FS_02</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">Flagship Production Repositories:</p>
            {projectsData.map(p => (
              <div key={p.id} className="border-l-2 border-[#2ECC71] pl-2 space-y-0.5">
                <p className="font-medium text-white">{p.title} ({p.date})</p>
                <p className="text-white/50">{p.description}</p>
                <p className="text-[#2ECC71]">Stack: {p.tools.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'patent':
        output = (
          <div className="space-y-1 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">IP Patent: {patentData.title}</p>
            <p>• Status: {patentData.status} ({patentData.date})</p>
            <p>• Focus: {patentData.description}</p>
            <p>• Repository: <a href={patentData.repoUrl} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{patentData.repoUrl}</a></p>
          </div>
        );
        break;

      case 'awards':
        output = (
          <div className="space-y-1.5 text-xs text-white/70 font-mono font-light">
            <p className="text-[#F1C40F] font-medium">Hackathon Honors & Awards:</p>
            {achievementsData.map(a => (
              <p key={a.id}>🏆 <strong className="text-white font-medium">{a.title}</strong> — {a.organizer} ({a.date})</p>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">Technical Core Stack:</p>
            <p>• Languages: Java, SQL, JavaScript, Embedded C</p>
            <p>• Web: React 19, Node.js, Express, Tailwind CSS, WebSocket, HTML5, CSS3</p>
            <p>• Hardware/IoT: Arduino IDE, Embedded C, BSNL Telecom Networks</p>
            <p>• Cloud & DevOps: Docker, Render, Git, GitHub, Leaflet.js</p>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-2 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">Professional Experience:</p>
            {experienceData.map(e => (
              <div key={e.id}>
                <p className="text-white font-medium">{e.role} @ {e.company} ({e.period})</p>
                <p className="text-white/40">• {e.highlights[0]}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs text-white/70 font-mono font-light">
            <p className="text-[#2ECC71] font-medium">Direct Channels:</p>
            <p>• Email: <span className="text-white font-medium">{developerProfile.email}</span></p>
            <p>• Phone: <span className="text-white font-medium">{developerProfile.phone}</span></p>
            <p>• LinkedIn: <a href={developerProfile.linkedin} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{developerProfile.linkedin}</a></p>
          </div>
        );
        break;

      case 'sudo hire':
      case 'hire':
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#2ECC71', '#27ae60', '#F1C40F']
        });
        output = (
          <div className="space-y-1 text-xs bg-white/[0.02] p-3 rounded-xl border border-[#2ECC71]/30 text-[#2ECC71]">
            <p className="font-medium text-sm">🎉 Sudo Access Granted: Excellent Decision!</p>
            <p className="text-white/70 font-light">Sowdeeswari K is currently open for Full Stack Developer roles, ECE internships, and innovative engineering challenges.</p>
            <p className="pt-1 text-white/80">
              👉 Drop an email to <a href={`mailto:${developerProfile.email}`} className="text-[#2ECC71] font-medium underline">{developerProfile.email}</a> or call <strong className="text-white">{developerProfile.phone}</strong>.
            </p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = (
          <p className="text-xs text-red-400 font-mono">
            Command not recognized: <span className="font-mono">{cmd}</span>. Type <span className="text-[#2ECC71] font-medium">help</span> for valid commands.
          </p>
        );
    }

    setHistory(prev => [...prev, { command: input, output }]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`bg-[#080809] border border-white/10 rounded-2xl shadow-2xl flex flex-col transition-all ${
          isExpanded ? 'w-full h-[92vh]' : 'w-full max-w-3xl h-[560px]'
        }`}
      >
        {/* Terminal Title Bar */}
        <div className="bg-[#080809] px-4 py-3 rounded-t-2xl border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
                title="Close terminal"
              />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-3 h-3 rounded-full bg-[#2ECC71]/80 hover:bg-[#2ECC71] transition-colors"
                title="Toggle maximize"
              />
            </div>
            <span className="text-xs font-mono text-white/70 font-medium flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#2ECC71]" />
              <span>sowdeeswari@portfolio-cli: ~</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded text-white/40 hover:text-white transition-colors"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Command Output Body */}
        <div ref={scrollRef} className="flex-1 p-5 overflow-y-auto font-mono text-xs space-y-4">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-white/40">
                <span className="text-[#2ECC71] font-semibold">sowdeeswari:~$</span>
                <span className="text-white">{item.command}</span>
              </div>
              <div className="pl-4 pt-0.5">{item.output}</div>
            </div>
          ))}
        </div>

        {/* Command Input Prompt Form */}
        <form
          onSubmit={handleCommand}
          className="bg-[#080809] px-4 py-3 rounded-b-2xl border-t border-white/10 flex items-center gap-2 font-mono text-xs"
        >
          <span className="text-[#2ECC71] font-semibold shrink-0">sowdeeswari:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'projects', 'github', 'patent', 'sudo hire'..."
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-white/30"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-[#2ECC71] text-black hover:bg-[#27ae60] transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
