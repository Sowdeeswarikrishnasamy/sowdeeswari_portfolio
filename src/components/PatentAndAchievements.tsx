import React from 'react';
import { Award, ShieldCheck, Trophy, Sparkles, ExternalLink, Github, CheckCircle2, Bookmark, FileCheck2, Cpu } from 'lucide-react';
import { patentData, achievementsData, certificationsData } from '../data/portfolioData';

export const PatentAndAchievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-[#080809] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Trophy className="w-3.5 h-3.5" />
              <span>Honors, Intellectual Property & Hackathons</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Patent & Key Achievements
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Recognized at nationwide hackathons (IIT Madras DPI & Suvidha) alongside an officially filed AI patent for civic administration.
            </p>
          </div>
        </div>

        {/* 1. PATENT SPOTLIGHT CARD */}
        <div className="bg-white/[0.02] hover:bg-white/[0.03] rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden group transition-all">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2ECC71]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Patent info (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2ECC71]" />
                  <span>Intellectual Property Patent</span>
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono text-white/40 bg-[#080809] border border-white/5">
                  {patentData.date} • {patentData.status}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-light text-white leading-snug">
                {patentData.title}
              </h3>

              <p className="text-sm text-white/60 leading-relaxed font-light">
                {patentData.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {patentData.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-white/70 bg-[#080809] p-2.5 rounded-xl border border-white/5 font-light">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2ECC71] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href={patentData.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black font-semibold text-xs font-mono uppercase tracking-wider transition-all shadow-md shadow-[#2ECC71]/15"
                >
                  <Github className="w-4 h-4 fill-current" />
                  <span>Inspect Smart Civic Kiosk Codebase</span>
                </a>
              </div>
            </div>

            {/* Right side: Patent verification badge (4 cols) */}
            <div className="lg:col-span-4 bg-[#080809] rounded-2xl p-6 border border-white/10 text-center space-y-4 shadow-inner">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71]">
                <FileCheck2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#2ECC71] block font-bold uppercase tracking-widest">Official Filing</span>
                <h4 className="text-base font-medium text-white mt-1">Autonomous Civic AI</h4>
                <p className="text-xs text-white/40 mt-1 font-mono">
                  Engineered using Java, JavaScript, AI NLP Classification & SQL Database Routing
                </p>
              </div>
              <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-[#F1C40F]">
                ★ Demonstrated at Suvidha National Hackathon (Rank 10)
              </div>
            </div>

          </div>
        </div>

        {/* 2. HACKATHONS & ACHIEVEMENTS GRID */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#F1C40F]" />
            <h3 className="text-2xl font-light text-white">Hackathon Honors & Competitions</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievementsData.map((item) => {
              const isIIT = item.badgeType === 'National Finalist';
              const isSuvidha = item.badgeType === 'Top 10 Rank';

              return (
                <div
                  key={item.id}
                  className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                        isIIT
                          ? 'bg-white/5 text-[#F1C40F] border border-[#F1C40F]/30'
                          : isSuvidha
                          ? 'bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30'
                          : 'bg-white/5 text-white/70 border border-white/10'
                      }`}>
                        {item.badgeType}
                      </span>
                      <span className="text-xs font-mono text-white/40">{item.date}</span>
                    </div>

                    <h4 className="text-base font-medium text-white leading-snug">
                      {item.title}
                    </h4>

                    <span className="text-xs font-mono text-white/40 block">
                      Organized by: <strong className="text-white/80 font-normal">{item.organizer}</strong>
                    </span>

                    <p className="text-xs text-white/60 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#080809] text-white/50 border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. PROFESSIONAL CERTIFICATIONS */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#2ECC71]" />
            <h3 className="text-2xl font-light text-white">Professional Certifications</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-white/40">{cert.date}</span>
                  </div>

                  <h4 className="text-base font-medium text-white leading-snug">
                    {cert.title}
                  </h4>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">Verified Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#080809] text-white/60 border border-white/5"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
