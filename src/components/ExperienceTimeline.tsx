import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Building2, Sparkles, Award } from 'lucide-react';
import { experienceData, educationData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-[#080809] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Career & Academic Path</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Work Experience & Education
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Proven hands-on enterprise development, industrial telecom infrastructure exposure, and academic rigor in Electronics & Communication.
            </p>
          </div>
        </div>

        {/* 2-Column Grid: Left Work Experience (6 cols), Right Education (6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* LEFT: WORK EXPERIENCE */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71]">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-light text-white">Work Experience</h3>
                <p className="text-xs text-white/40 font-mono">Internships & Industrial Traineeships</p>
              </div>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-white/10">
              {experienceData.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#080809] border-2 border-[#2ECC71] group-hover:bg-[#2ECC71] transition-colors shadow-sm" />

                  <div className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all space-y-4 shadow-lg">
                    
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-medium text-white group-hover:text-[#2ECC71] transition-colors">
                          {exp.role}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-[#2ECC71] font-mono mt-0.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-white/80 border border-white/10">
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-white/40 font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-white/40" />
                        <span>{exp.location}</span>
                      </span>
                      <span>•</span>
                      <span className="text-white/70 font-medium">{exp.mode}</span>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 pt-1">
                      {exp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/60 leading-relaxed font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2ECC71] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {exp.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#080809] text-white/50 border border-white/5"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: EDUCATION */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-light text-white">Education Background</h3>
                <p className="text-xs text-white/40 font-mono">Academic Records & Institutions</p>
              </div>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-white/10">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#080809] border-2 border-white/40 group-hover:border-[#2ECC71] transition-colors shadow-sm" />

                  <div className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all space-y-4 shadow-lg">
                    
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-medium text-white group-hover:text-[#2ECC71] transition-colors">
                          {edu.degree}
                        </h4>
                        <div className="text-xs text-white/50 font-mono mt-0.5">
                          {edu.institution}
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 text-white/80 border border-white/10">
                        {edu.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-lg bg-white/5 text-[#2ECC71] font-bold border border-[#2ECC71]/30">
                        {edu.score}
                      </span>
                      <span className="flex items-center gap-1 text-white/40">
                        <MapPin className="w-3 h-3 text-white/40" />
                        <span>{edu.location}</span>
                      </span>
                    </div>

                    <p className="text-xs text-white/60 leading-relaxed pt-1 font-light">
                      {edu.highlights}
                    </p>

                    <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-white/40 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#F1C40F]" />
                      <span>{edu.status}</span>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
