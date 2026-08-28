import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, Sparkles, Heart } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080809] border-t border-white/5 py-12 relative text-xs text-white/40 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-bold text-[#2ECC71]">
              SK
            </div>
            <div>
              <span className="font-medium text-white font-sans text-sm">{developerProfile.name}</span>
              <p className="text-[11px] text-white/40 font-light">Full Stack Developer & ECE Engineer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={developerProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={developerProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-[#2ECC71] border border-white/10 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${developerProfile.email}`}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-[#2ECC71] border border-white/10 transition-colors"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors text-xs font-mono uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#2ECC71]" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40 font-light">
          <p>© {new Date().getFullYear()} {developerProfile.name}. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Built with React 19, Tailwind CSS & GitHub Live Telemetry</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
