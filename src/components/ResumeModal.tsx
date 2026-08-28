import React, { useState } from 'react';
import { X, Printer, Copy, Check, ExternalLink, Download, Mail, Phone, MapPin, Award, ShieldCheck } from 'lucide-react';
import { developerProfile, experienceData, projectsData, achievementsData, certificationsData, patentData, educationData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `
SOWDEESWARI K
Email: ${developerProfile.email}
LinkedIn: ${developerProfile.linkedin}
GitHub: ${developerProfile.github}
Mobile: ${developerProfile.phone}

CAREER OBJECTIVE
${developerProfile.careerObjective}

EDUCATION
• B.E. Electronics and Communication Engineering - CGPA: 8.40 (2023 - 2027)
  V.S.B College of Engineering Technical Campus, Coimbatore, Tamil Nadu
• XII-Higher Secondary certificate - Percentage: 80.5% (2022 - 2023)
  Government girls Higher Secondary School, Dindigul, Tamil Nadu

SKILLS
Languages: Java, SQL, JavaScript
Web: HTML, CSS, React, Node.js, Express
Tools & Concepts: Git, GitHub, VS Code, Leaflet.js, Docker, WebSockets, Data Structures
Hardware/IoT: Arduino, Embedded C, BSNL Telecom Networks
Soft Skills: Teamwork, Problem Solving, Adaptability, Time Management, Leadership

WORK EXPERIENCE
• Full Stack Developer Intern | Codec Technologies (Jan 2026 – Feb 2026, Mumbai Remote)
• Industrial Trainee | Intel Bharat – BSNL (Jan 2024 – Feb 2024, Udumalpet)

PROJECTS
• HoloSense Spatial Address Verification System | IIT Madras (Jan 2026)
  Source: https://github.com/Sowdeeswarikrishnasamy/Holosense-global-server
  Live: https://holosense-global-server.onrender.com
• Real-Time Chat Application | Codec Technologies (Feb 2026)
  Source: https://github.com/Sowdeeswarikrishnasamy/Real-Time-Secure-Chat-Application-JWT-Socket.io-
• Client Lead Management System (Mini CRM) | Codec Technologies (Feb 2026)
  Source: https://github.com/Sowdeeswarikrishnasamy/FUTURE_FS_02
• High-Tech Classroom Automation | V.S.B College (Dec 2024)

KEY ACHIEVEMENTS
• National Finalist in Digital Address DPI Innovation Hackathon | IIT Madras (Jan 2026)
• Hackathon Participant | Quantumard Technologies | Phase 2 (Feb 2026)
• Stood at Rank 10 in Suvidha National Level Hackathon | Phase 1 (Mar 2026)

PATENT
• AI-Powered Complaint Management System (Mar 2026)
  Source: https://github.com/Sowdeeswarikrishnasamy/smartcivickiosk_suvidha

CERTIFICATIONS
• Complete Front End Development Journey | Infosys Springboard (Jan 2026)
• Internet of Things | Infosys Springboard (May 2025)
• Generative AI in Data Analytics | Coursera (May 2025)
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#080809] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="bg-[#080809] px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-medium text-white font-mono text-sm uppercase tracking-wider">Official Resume Document</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30">
              Verified 2026
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono border border-white/10 flex items-center gap-1.5 transition-colors uppercase tracking-wider"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2ECC71]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black font-semibold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border border-white/10 ml-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#080809] text-white/80 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="text-center space-y-2 pb-6 border-b border-white/10">
            <h1 className="text-3xl font-light tracking-wide text-white print:text-black font-sans uppercase">
              {developerProfile.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono text-white/60">
              <span>Email: <strong className="text-[#2ECC71] font-normal">{developerProfile.email}</strong></span>
              <span>•</span>
              <span>LinkedIn: <a href={developerProfile.linkedin} target="_blank" rel="noreferrer" className="text-white/80 underline hover:text-[#2ECC71]">sowdeeswari-k</a></span>
              <span>•</span>
              <span>GitHub: <a href={developerProfile.github} target="_blank" rel="noreferrer" className="text-white/80 underline hover:text-[#2ECC71]">Sowdeeswarikrishnasamy</a></span>
              <span>•</span>
              <span>Mobile: <strong>{developerProfile.phone}</strong></span>
            </div>
          </div>

          {/* Career Objective */}
          <div className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Career Objective
            </h2>
            <p className="text-xs text-white/60 leading-relaxed text-justify font-light">
              {developerProfile.careerObjective}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Education
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                <div>
                  <strong className="text-white block font-medium">B.E. Electronics and Communication Engineering — CGPA: 8.40</strong>
                  <span className="text-white/50 font-light">V.S.B College of Engineering Technical Campus, Coimbatore, Tamil Nadu</span>
                </div>
                <span className="font-mono text-white/40 shrink-0">2023 – 2027</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                <div>
                  <strong className="text-white block font-medium">XII-Higher Secondary Certificate — Percentage: 80.5%</strong>
                  <span className="text-white/50 font-light">Government Girls Higher Secondary School, Dindigul, Tamil Nadu</span>
                </div>
                <span className="font-mono text-white/40 shrink-0">2022 – 2023</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div><strong className="text-white font-medium">Languages:</strong> <span className="text-white/60">Java, SQL, JavaScript</span></div>
              <div><strong className="text-white font-medium">Web:</strong> <span className="text-white/60">HTML, CSS, React, Node.js, Express</span></div>
              <div><strong className="text-white font-medium">Concepts:</strong> <span className="text-white/60">Data Structures (Basics), WebSockets</span></div>
              <div><strong className="text-white font-medium">Tools:</strong> <span className="text-white/60">Git, GitHub, VS Code, Docker, Leaflet.js</span></div>
              <div><strong className="text-white font-medium">Hardware:</strong> <span className="text-white/60">Arduino IDE, Embedded C, BSNL Telecom</span></div>
              <div><strong className="text-white font-medium">Soft Skills:</strong> <span className="text-white/60">Teamwork, Problem Solving, Leadership</span></div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Work Experience
            </h2>
            {experienceData.map(e => (
              <div key={e.id} className="space-y-1.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                  <div>
                    <strong className="text-white font-medium">{e.role} | {e.company}</strong>
                    <span className="text-white/40 block font-light">{e.location} ({e.mode})</span>
                  </div>
                  <span className="font-mono text-white/40 shrink-0">{e.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-white/60 font-light">
                  {e.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Projects
            </h2>
            {projectsData.map(p => (
              <div key={p.id} className="space-y-1 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                  <strong className="text-white font-medium">{p.title} {p.affiliation ? `| ${p.affiliation}` : ''}</strong>
                  <span className="font-mono text-white/40 shrink-0">{p.date}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-white/60 font-light">
                  {p.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
                <div className="text-[11px] font-mono text-white/40 pt-0.5">
                  <span className="text-white/80 font-normal">Tools:</span> {p.tools.join(', ')}
                  <br />
                  <span className="text-white/80 font-normal">Source:</span> <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{p.githubUrl}</a>
                  {p.liveUrl && (
                    <>
                      <br />
                      <span className="text-white/80 font-normal">Live Link:</span> <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{p.liveUrl}</a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Key Achievements */}
          <div className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Key Achievements
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-white/60 font-light">
              {achievementsData.map(a => (
                <li key={a.id}>
                  <strong className="text-white font-medium">{a.title}</strong> — {a.organizer} ({a.date})
                </li>
              ))}
            </ul>
          </div>

          {/* Patent */}
          <div className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Patent
            </h2>
            <div className="text-xs space-y-1">
              <strong className="text-white font-medium">{patentData.title} ({patentData.date})</strong>
              <p className="text-white/60 font-light">{patentData.description}</p>
              <p className="font-mono text-[11px] text-white/40">
                Source: <a href={patentData.repoUrl} target="_blank" rel="noreferrer" className="text-[#2ECC71] underline">{patentData.repoUrl}</a>
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-medium uppercase tracking-widest text-[#2ECC71] font-mono border-b border-white/10 pb-1">
              Certifications
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs text-white/60 font-light">
              {certificationsData.map(c => (
                <li key={c.id}>
                  <strong className="text-white font-medium">{c.title}</strong> | {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </div>

          {/* Declaration */}
          <div className="pt-4 border-t border-white/10 text-xs text-white/40 space-y-3">
            <p className="italic font-light">
              I hereby declare that the details provided are true to the best of my knowledge.
            </p>
            <div className="flex items-center justify-between font-mono pt-2">
              <span>Place: Tamil Nadu, India</span>
              <span className="text-[#2ECC71] font-medium text-sm">K. Sowdeeswari</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
