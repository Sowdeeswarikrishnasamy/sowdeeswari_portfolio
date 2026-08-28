import React, { useState, useEffect } from 'react';
import { Terminal, Github, Linkedin, Mail, Phone, FileText, Menu, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal, onOpenResume, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'GitHub Matrix', href: '#github-hub' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Patent & Awards', href: '#achievements' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080809]/90 backdrop-blur-md border-b border-white/5 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand & Status */}
        <a href="#" className="flex items-center gap-3.5 group">
          <div className="relative">
            <div className="w-10 h-10 bg-[#2ECC71] rounded-full flex items-center justify-center font-bold text-black text-xs font-mono shadow-md group-hover:scale-105 transition-all">
              SK
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#2ECC71] border-2 border-[#080809] rounded-full"></span>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-semibold tracking-[0.2em] uppercase text-xs text-[#F0F0F0] group-hover:text-[#2ECC71] transition-colors">
                {developerProfile.name}
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC71] mr-1.5 animate-ping"></span>
                Available for Roles
              </span>
            </div>
            <p className="text-[10px] text-white/40 font-mono tracking-wider uppercase hidden md:block">
              Full Stack Engineer • IoT & 5G
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.25em] font-semibold uppercase text-white/40">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`transition-all py-1 ${
                  isActive
                    ? 'text-white border-b-2 border-[#2ECC71] pb-0.5 font-bold'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Terminal button */}
          <button
            id="nav-terminal-btn"
            onClick={onOpenTerminal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-[#2ECC71] border border-white/10 text-xs font-mono transition-all hover:border-[#2ECC71]/40"
            title="Open Interactive Terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-[#2ECC71]" />
            <span>CLI</span>
            <kbd className="text-[9px] bg-white/5 px-1 py-0.5 rounded text-white/40 border border-white/10">~</kbd>
          </button>

          {/* Resume button */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-white/80 text-xs font-mono border border-white/10 transition-all hover:border-white/20"
          >
            <FileText className="w-3.5 h-3.5 text-white/60" />
            <span className="uppercase tracking-wider text-[11px]">Resume</span>
          </button>

          {/* Direct GitHub Link */}
          <a
            id="nav-github-link"
            href={developerProfile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2ECC71] hover:bg-[#27ae60] text-black text-xs font-semibold uppercase tracking-wider shadow-sm transition-all"
          >
            <Github className="w-3.5 h-3.5 fill-current" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenTerminal}
            className="p-2 rounded-lg bg-white/[0.03] text-[#2ECC71] border border-white/10"
            aria-label="Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/[0.03] text-white/80 border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#080809]/98 border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-white/70 bg-white/[0.02] hover:bg-white/[0.06] hover:text-[#2ECC71]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2 px-4 rounded-lg bg-white/[0.03] text-white text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 border border-white/10"
            >
              <FileText className="w-4 h-4 text-[#2ECC71]" />
              View Resume
            </button>
            <a
              href={developerProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-4 rounded-lg bg-[#2ECC71] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4 fill-current" />
              Follow on GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
