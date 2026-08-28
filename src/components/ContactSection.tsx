import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, Linkedin, Github, MessageSquare, Sparkles, ShieldCheck } from 'lucide-react';
import { developerProfile } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#10b981', '#06b6d4', '#8b5cf6']
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-[#080809] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Mail className="w-3.5 h-3.5" />
              <span>Let's Connect</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Get in Touch & Collaborate
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Open for software engineering opportunities, full-stack internships, hackathon collaborations, and innovative engineering conversations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Info & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Availability Banner */}
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#2ECC71] text-xs font-mono font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#2ECC71] animate-ping"></span>
                <span>STATUS: AVAILABLE FOR OPPORTUNITIES</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Ready to contribute to high-impact development teams with strong foundations in Java, React, Node.js, WebSockets, and spatial geocoding.
              </p>
            </div>

            {/* Direct Details Card */}
            <div className="bg-white/[0.02] rounded-2xl p-6 border border-white/10 space-y-4 shadow-xl">
              <h3 className="font-medium text-white text-base">Direct Channels</h3>

              {/* Email */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#080809] border border-white/5">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider block">Email Address</span>
                    <a
                      href={`mailto:${developerProfile.email}`}
                      className="text-xs font-mono text-white/80 hover:text-[#2ECC71] transition-colors truncate block"
                    >
                      {developerProfile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(developerProfile.email, 'email')}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border border-white/10 transition-colors ml-2"
                  title="Copy email"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4 text-[#2ECC71]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#080809] border border-white/5">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider block">Phone & WhatsApp</span>
                    <a
                      href={`tel:${developerProfile.phone}`}
                      className="text-xs font-mono text-white/80 hover:text-[#2ECC71] transition-colors truncate block"
                    >
                      {developerProfile.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(developerProfile.phone, 'phone')}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border border-white/10 transition-colors ml-2"
                  title="Copy phone"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4 text-[#2ECC71]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#080809] border border-white/5 text-xs font-mono">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase tracking-wider block">Base Location</span>
                  <span className="text-white/80">{developerProfile.location}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2 flex gap-3">
                <a
                  href={developerProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-[#2ECC71] text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#2ECC71]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={developerProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right: Interactive Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white/[0.02] rounded-2xl p-7 sm:p-8 border border-white/10 shadow-xl relative">
              <h3 className="text-xl font-light text-white">Send Direct Message</h3>
              <p className="text-xs text-white/40 font-mono mt-1 mb-6">
                Leave a note about job opportunities, project inquiries, or hackathon discussions.
              </p>

              {submitted ? (
                <div className="bg-white/[0.02] border border-[#2ECC71]/30 rounded-2xl p-6 text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#2ECC71]/10 text-[#2ECC71] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-medium text-white text-base">Message Sent Successfully!</h4>
                  <p className="text-xs text-white/60 max-w-md mx-auto font-light">
                    Thank you for reaching out! Sowdeeswari K will respond to your email at <strong className="text-[#2ECC71]">{formData.email || 'your email'}</strong> promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-1.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black text-xs font-semibold font-mono uppercase tracking-wider transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-white/60 uppercase tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Priya Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#2ECC71] font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-white/60 uppercase tracking-wider">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. priya@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#2ECC71] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/60 uppercase tracking-wider">Subject / Topic</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Full Stack Developer Opportunity / Project Collaboration"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#2ECC71] font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/60 uppercase tracking-wider">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Sowdeeswari, I came across your GitHub portfolio and HoloSense project..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#2ECC71] font-mono resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] disabled:opacity-50 text-black font-semibold text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-[#2ECC71]/15 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Sowdeeswari</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
