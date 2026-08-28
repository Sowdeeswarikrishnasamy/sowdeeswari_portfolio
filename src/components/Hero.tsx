import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  ArrowRight, 
  Terminal, 
  Award, 
  Cpu, 
  MapPin, 
  Sparkles,
  GitBranch,
  ShieldCheck,
  Code2
} from 'lucide-react';
import { developerProfile } from '../data/portfolioData';
import confetti from 'canvas-confetti';

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  totalContributions: number;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, onOpenResume, totalContributions }) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(type);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const triggerCelebrate = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#06b6d4', '#3b82f6']
    });
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#2ECC71]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-[#2ECC71]/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 subtle-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Bio & Core Pitch (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top pill tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-white/90">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC71] animate-pulse"></span>
                <span>Full Stack Developer</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-white/80">
                <Cpu className="w-3 h-3 text-[#2ECC71]" />
                <span>ECE Engineer (CGPA 8.40)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-white/80">
                <Award className="w-3 h-3 text-[#F1C40F]" />
                <span>IIT Madras Finalist</span>
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#2ECC71] block mb-2 font-mono">
                Autonomous Systems & High-Throughput Engineering
              </span>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-light tracking-tight text-[#F0F0F0] leading-[1.08]">
                Hi, I'm <span className="italic font-serif font-normal text-[#2ECC71]">{developerProfile.name}</span>
              </h1>
              <p className="mt-3 text-lg sm:text-xl text-white/70 font-light leading-relaxed">
                Engineering distributed full-stack systems, real-time communication architectures, and embedded IoT hardware.
              </p>
            </div>

            {/* Concise Mission / Bio */}
            <p className="text-sm text-white/50 leading-relaxed max-w-2xl">
              Electronics & Communication engineer at <strong className="text-white font-medium">V.S.B College of Engineering</strong> with hands-on enterprise internship experience at <strong className="text-white font-medium">Codec Technologies</strong> and industrial telecom infrastructure training at <strong className="text-white font-medium">Intel Bharat - BSNL</strong>. Builder of HoloSense spatial geocoder & patent holder for AI civic administration.
            </p>

            {/* Quick Contact & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#github-hub"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black font-semibold text-xs uppercase tracking-wider shadow-lg shadow-[#2ECC71]/15 transition-all"
              >
                <Github className="w-4 h-4 fill-current" />
                <span>GitHub Matrix</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/90 font-mono text-xs uppercase tracking-wider border border-white/10 transition-all"
              >
                <Code2 className="w-4 h-4 text-[#2ECC71]" />
                <span>View Projects ({4})</span>
              </a>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] text-white/70 font-mono text-xs border border-white/10 hover:border-[#2ECC71]/40 transition-all"
                title="Launch Interactive Terminal"
              >
                <Terminal className="w-4 h-4 text-[#2ECC71]" />
                <span>Launch CLI</span>
              </button>
            </div>

            {/* Interactive Social & Direct Contact Badges */}
            <div className="pt-3 border-t border-white/5 flex flex-wrap items-center gap-3 text-xs">
              {/* Email chip with copy */}
              <div className="flex items-center bg-white/[0.02] rounded-lg p-1 border border-white/10">
                <a
                  href={`mailto:${developerProfile.email}`}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-white/70 hover:text-[#2ECC71] font-mono transition-colors text-xs"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2ECC71]" />
                  <span>{developerProfile.email}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(developerProfile.email, 'email')}
                  className="p-1.5 hover:bg-white/5 rounded text-white/40 hover:text-white transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedItem === 'email' ? <Check className="w-3.5 h-3.5 text-[#2ECC71]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone chip with copy */}
              <div className="flex items-center bg-white/[0.02] rounded-lg p-1 border border-white/10">
                <a
                  href={`tel:${developerProfile.phone}`}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-white/70 hover:text-[#2ECC71] font-mono transition-colors text-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#2ECC71]" />
                  <span>{developerProfile.phone}</span>
                </a>
                <button
                  onClick={() => copyToClipboard(developerProfile.phone, 'phone')}
                  className="p-1.5 hover:bg-white/5 rounded text-white/40 hover:text-white transition-colors"
                  title="Copy phone number"
                >
                  {copiedItem === 'phone' ? <Check className="w-3.5 h-3.5 text-[#2ECC71]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* LinkedIn pill */}
              <a
                href={developerProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.02] hover:bg-white/5 text-white/70 hover:text-white rounded-lg border border-white/10 font-mono text-xs transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-white/60" />
                <span>LinkedIn</span>
              </a>

              {/* GitHub pill */}
              <a
                href={developerProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.02] hover:bg-white/5 text-white/70 hover:text-white rounded-lg border border-white/10 font-mono text-xs transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-white/60" />
                <span>@Sowdeeswarikrishnasamy</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Profile Card & Live Snapshot (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white/[0.02] p-6 border border-white/10 shadow-2xl backdrop-blur-sm">
              
              {/* Top card header with avatar & live beacon */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={developerProfile.avatarUrl}
                      alt={developerProfile.name}
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                      className="w-16 h-16 rounded-2xl object-cover border border-white/15 shadow-md bg-[#121214]"
                    />
                    <div className="w-16 h-16 rounded-2xl bg-[#121214] flex items-center justify-center font-bold text-xl text-[#2ECC71] border border-white/10 -z-10 absolute inset-0">
                      SK
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#2ECC71] border-2 border-[#080809] rounded-full"></span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base flex items-center gap-1.5">
                      <span>{developerProfile.name}</span>
                      <ShieldCheck className="w-4 h-4 text-[#2ECC71]" />
                    </h3>
                    <p className="text-xs text-white/50 font-mono">VSB College of Engineering</p>
                    <div className="flex items-center gap-1 text-[11px] text-[#2ECC71] font-mono mt-0.5">
                      <MapPin className="w-3 h-3" />
                      <span>Coimbatore, Tamil Nadu</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    triggerCelebrate();
                    onOpenResume();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/80 font-mono uppercase tracking-wider transition-colors"
                >
                  vCard
                </button>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 py-5">
                <div className="bg-[#080809] p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Academics</span>
                  <span className="text-2xl font-mono text-white mt-1 block">8.40 <span className="text-xs font-normal text-[#2ECC71]">CGPA</span></span>
                  <span className="text-[10px] text-white/40 font-mono block mt-0.5">B.E. ECE (2023 - 2027)</span>
                </div>

                <div className="bg-[#080809] p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">GitHub Activity</span>
                  <span className="text-2xl font-mono text-[#2ECC71] mt-1 block">{totalContributions}+</span>
                  <span className="text-[10px] text-white/40 font-mono block mt-0.5">Annual Commits & Telemetry</span>
                </div>

                <div className="bg-[#080809] p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Intellectual Property</span>
                  <span className="text-sm font-semibold text-white mt-1 block truncate">Patent Filed</span>
                  <span className="text-[10px] text-white/40 font-mono block mt-0.5">AI Civic Kiosk (2026)</span>
                </div>

                <div className="bg-[#080809] p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Hackathons</span>
                  <span className="text-sm font-semibold text-white mt-1 block truncate">IIT Madras Finalist</span>
                  <span className="text-[10px] text-white/40 font-mono block mt-0.5">& Suvidha Rank 10</span>
                </div>
              </div>

              {/* Terminal Quick Snippet Box */}
              <div className="bg-[#080809] rounded-xl p-3.5 border border-white/5 font-mono text-xs text-white/70 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/40 border-b border-white/5 pb-1.5 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/80"></span>
                    <span className="w-2 h-2 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2 h-2 rounded-full bg-[#2ECC71]/80"></span>
                    <span className="tracking-wider uppercase">bash - profile_telemetry.sh</span>
                  </span>
                  <span>v2.6</span>
                </div>
                <p className="text-[#2ECC71] text-[11px]">
                  $ curl -s https://api.github.com/users/Sowdeeswarikrishnasamy | jq .
                </p>
                <p className="text-white/40 text-[11px]">
                  &#123; "status": "Available", "stack": ["Java", "React", "Node.js", "SQL", "IoT"] &#125;
                </p>
              </div>

              {/* Bottom Quick Action */}
              <div className="pt-4 flex items-center justify-between">
                <span className="text-xs text-white/40 font-mono">Discuss collaboration or roles:</span>
                <a
                  href="#contact"
                  className="text-xs font-mono text-[#2ECC71] hover:underline flex items-center gap-1 uppercase tracking-wider"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
