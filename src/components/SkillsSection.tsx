import React, { useState } from 'react';
import { Code2, Globe, Cpu, Wrench, Sparkles, CheckCircle, Terminal, Layers, Search } from 'lucide-react';
import { skillGroupsData } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState('');

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Code2': return <Code2 className="w-5 h-5 text-[#2ECC71]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#2ECC71]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#2ECC71]" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-[#F1C40F]" />;
      default: return <Code2 className="w-5 h-5 text-[#2ECC71]" />;
    }
  };

  const filteredGroups = skillGroupsData.map(group => {
    const matchingSkills = group.skills.filter(s => 
      s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.experience.toLowerCase().includes(searchFilter.toLowerCase())
    );
    return {
      ...group,
      skills: matchingSkills
    };
  }).filter(group => {
    const matchesCat = activeCategory === 'All' || group.category.includes(activeCategory);
    return matchesCat && group.skills.length > 0;
  });

  return (
    <section id="skills" className="py-20 bg-[#080809] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Layers className="w-3.5 h-3.5" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Skills & Engineering Stack
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Cross-disciplinary proficiency spanning backend Java & Node.js, distributed databases, modern frontend, and embedded microcontrollers.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Java, Docker)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-[#080809] border border-white/10 text-xs font-mono text-white placeholder-white/40 focus:outline-none focus:border-[#2ECC71] w-56 sm:w-64"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredGroups.map((group, gIdx) => (
            <div
              key={gIdx}
              className="bg-white/[0.02] hover:bg-white/[0.03] rounded-2xl p-7 border border-white/10 hover:border-white/20 transition-all space-y-6 shadow-xl"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-[#080809] border border-white/10 flex items-center justify-center shadow-inner">
                  {getCategoryIcon(group.icon)}
                </div>
                <div>
                  <h3 className="font-medium text-white text-lg">{group.category}</h3>
                  <span className="text-xs font-mono text-white/40">{group.skills.length} core competencies</span>
                </div>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5 bg-[#080809] p-3.5 rounded-xl border border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white font-mono text-xs flex items-center gap-2">
                        <span>{skill.name}</span>
                        {skill.featured && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] uppercase tracking-wider bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30">
                            Core
                          </span>
                        )}
                      </span>
                      <span className="text-xs font-mono text-[#2ECC71] font-bold">{skill.level}%</span>
                    </div>

                    {/* Progress indicator */}
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2ECC71] transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <p className="text-[11px] font-mono text-white/40 pt-0.5">
                      {skill.experience}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Work Ethic Banner */}
        <div className="bg-white/[0.02] rounded-2xl p-6 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-medium text-white font-mono uppercase tracking-wider">Professional & Collaborative Attributes</h4>
            <p className="text-xs text-white/40 mt-0.5 font-light">
              Demonstrated through university leadership, hackathon sprint coordination, and remote internship delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Teamwork & Coordination', 'Analytical Problem Solving', 'Fast Technical Adaptability', 'Time Management', 'Engineering Leadership'].map((soft, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-xs font-mono bg-[#080809] text-[#2ECC71] border border-[#2ECC71]/30"
              >
                ✓ {soft}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
