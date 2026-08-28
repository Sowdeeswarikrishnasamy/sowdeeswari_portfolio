import React, { useState } from 'react';
import { 
  Code2, 
  ExternalLink, 
  Github, 
  MapPin, 
  MessageSquare, 
  TrendingUp, 
  Cpu, 
  Radio, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Play, 
  X, 
  Send, 
  Search, 
  ShieldCheck, 
  Activity,
  Zap,
  Award
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectItem } from '../types';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);
  const [activeDemo, setActiveDemo] = useState<'holosense' | 'chat' | null>(null);

  // --- HoloSense Simulator State ---
  const [addressInput, setAddressInput] = useState('IIT Madras Research Park, Chennai, India');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    address: string;
    lat: number;
    lng: number;
    confidence: number;
    status: 'Verified' | 'High Precision';
    edgeLatency: number;
    spatialTag: string;
  }>({
    address: 'IIT Madras Research Park, Chennai, India',
    lat: 12.9915,
    lng: 80.2425,
    confidence: 98.6,
    status: 'Verified',
    edgeLatency: 38,
    spatialTag: 'IN-TN-CHE-IITM-DPI'
  });

  // Sample addresses for HoloSense
  const sampleAddresses = [
    'IIT Madras Research Park, Chennai, India',
    'V.S.B College of Engineering, Coimbatore, Tamil Nadu',
    'Codec Technologies, Mumbai, Maharashtra, India',
    'BSNL Telecom Exchange, Udumalpet, Tamil Nadu'
  ];

  const handleVerifyAddress = (addrToTest?: string) => {
    const query = addrToTest || addressInput;
    setIsVerifying(true);

    setTimeout(() => {
      let lat = 12.9915;
      let lng = 80.2425;
      let conf = 98.4;
      let tag = 'DPI-SPATIAL-VERIFIED';

      if (query.includes('Coimbatore') || query.includes('V.S.B')) {
        lat = 10.9984;
        lng = 76.9632;
        conf = 99.1;
        tag = 'IN-TN-CBE-VSB-01';
      } else if (query.includes('Mumbai') || query.includes('Codec')) {
        lat = 19.0760;
        lng = 72.8777;
        conf = 97.8;
        tag = 'IN-MH-BOM-CODEC';
      } else if (query.includes('Udumalpet') || query.includes('BSNL')) {
        lat = 10.5847;
        lng = 77.2471;
        conf = 98.9;
        tag = 'IN-TN-UDT-BSNL-5G';
      }

      setVerificationResult({
        address: query,
        lat,
        lng,
        confidence: conf,
        status: 'Verified',
        edgeLatency: Math.floor(Math.random() * 20) + 25,
        spatialTag: tag
      });
      setIsVerifying(false);
    }, 600);
  };

  // --- Real-Time Chat Simulator State ---
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'peer'; text: string; time: string }>>([
    { sender: 'peer', text: '⚡ WebSocket handshake authenticated via JWT token.', time: '10:00 AM' },
    { sender: 'peer', text: 'Connected to Room #codec-engineering (Low latency mode)', time: '10:01 AM' },
    { sender: 'user', text: 'Broadcast test: HoloSense 5G edge verification deployed on Render!', time: '10:02 AM' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg = {
      sender: 'user' as const,
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');

    // Simulated peer echo
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'peer',
          text: `Ack [200 OK]: Node.js Socket received packet in 34ms!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 450);
  };

  const categories = ['All', 'Full Stack', 'Realtime', 'AI & System', 'IoT & Hardware'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case 'MapPin': return <MapPin className="w-5 h-5 text-[#2ECC71]" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-[#2ECC71]" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#F1C40F]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#2ECC71]" />;
      case 'Radio': return <Radio className="w-5 h-5 text-[#2ECC71]" />;
      default: return <Code2 className="w-5 h-5 text-[#2ECC71]" />;
    }
  };

  return (
    <section id="projects" className="py-20 bg-[#080809] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 mb-3 tracking-widest uppercase">
              <Code2 className="w-3.5 h-3.5" />
              <span>Engineering Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Featured Flagship Projects
            </h2>
            <p className="mt-2 text-white/50 text-sm max-w-2xl font-light">
              Production-grade systems ranging from IIT Madras spatial geocoding to low-latency WebSockets, CRM engines, and embedded microcontrollers.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#2ECC71] text-black font-bold shadow-md shadow-[#2ECC71]/20'
                    : 'bg-white/[0.02] text-white/50 hover:text-white hover:bg-white/[0.06] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isHolo = project.id === 'holosense';
            const isChat = project.id === 'realtime-chat';
            const isPatent = project.id === 'patent-civic-kiosk';

            return (
              <div
                key={project.id}
                className="bg-white/[0.02] hover:bg-white/[0.04] rounded-2xl p-7 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden group"
              >
                {/* Glow accent */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ECC71]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#2ECC71]/10 transition-all" />

                <div className="space-y-4">
                  
                  {/* Top Bar: Icon, Affiliation & Badges */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#080809] border border-white/10 flex items-center justify-center shadow-inner group-hover:border-[#2ECC71]/40 transition-colors">
                        {getIcon(project.iconName)}
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-[#2ECC71] font-semibold block uppercase tracking-wider">
                          {project.affiliation || project.category}
                        </span>
                        <span className="text-xs text-white/40 font-mono">{project.date}</span>
                      </div>
                    </div>

                    {/* Special status pills */}
                    {isHolo && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/5 text-[#F1C40F] border border-[#F1C40F]/30 flex items-center gap-1 shadow-sm uppercase tracking-wider">
                        <Award className="w-3 h-3" />
                        IIT Madras Finalist
                      </span>
                    )}
                    {isPatent && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/5 text-[#2ECC71] border border-[#2ECC71]/30 flex items-center gap-1 shadow-sm uppercase tracking-wider">
                        <ShieldCheck className="w-3 h-3" />
                        Patent Filed
                      </span>
                    )}
                    {isChat && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/5 text-white/80 border border-white/10 flex items-center gap-1 shadow-sm uppercase tracking-wider">
                        <Zap className="w-3 h-3 text-[#2ECC71]" />
                        &lt; 50ms Latency
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-xl font-medium text-white group-hover:text-[#2ECC71] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-white/50 mt-1">{project.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-white/60 leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Key Highlights / Bullets */}
                  <div className="space-y-2 pt-1">
                    {project.highlights.slice(0, 3).map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/70 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2ECC71] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Metrics Badges */}
                  {project.metrics && (
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="bg-[#080809] p-2.5 rounded-xl border border-white/5 font-mono text-center">
                          <span className="text-[10px] text-white/40 uppercase tracking-wider block truncate">{m.label}</span>
                          <span className="text-xs font-bold text-[#2ECC71] block truncate mt-0.5">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tools / Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#080809] text-white/60 border border-white/5"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  
                  {/* Left: Interactive Demo Simulators */}
                  <div className="flex items-center gap-2">
                    {isHolo && (
                      <button
                        onClick={() => setActiveDemo('holosense')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2ECC71]/10 hover:bg-[#2ECC71]/20 text-[#2ECC71] text-xs font-mono font-medium border border-[#2ECC71]/30 transition-colors uppercase tracking-wider shadow-sm"
                      >
                        <Play className="w-3 h-3 fill-current text-[#2ECC71]" />
                        <span>Simulator</span>
                      </button>
                    )}

                    {isChat && (
                      <button
                        onClick={() => setActiveDemo('chat')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/90 text-xs font-mono font-medium border border-white/10 transition-colors uppercase tracking-wider shadow-sm"
                      >
                        <Play className="w-3 h-3 fill-current text-[#2ECC71]" />
                        <span>Socket Tester</span>
                      </button>
                    )}

                    <button
                      onClick={() => setActiveProjectModal(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] text-white/70 text-xs font-mono border border-white/10 transition-colors uppercase tracking-wider"
                    >
                      <Layers className="w-3 h-3 text-[#2ECC71]" />
                      <span>Architecture</span>
                    </button>
                  </div>

                  {/* Right: GitHub & Live URLs */}
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black text-xs font-semibold uppercase tracking-wider transition-all shadow-md shadow-[#2ECC71]/15"
                      >
                        <span>Live Cloud</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] text-white/80 text-xs font-mono font-medium border border-white/10 hover:border-white/20 transition-colors uppercase tracking-wider"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* --- MODAL 1: HOLOSENSE LIVE GEOSPATIAL SIMULATOR --- */}
      {activeDemo === 'holosense' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl w-full max-w-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#F1C40F] bg-white/5 px-2.5 py-0.5 rounded border border-[#F1C40F]/30">
                  IIT Madras DPI Finalist Demo
                </span>
                <h3 className="text-2xl font-light text-white mt-2">
                  HoloSense Spatial Address Verification Simulator
                </h3>
                <p className="text-xs text-white/40 font-mono mt-1">
                  OpenStreetMap API + 5G Edge Geofencing Engine
                </p>
              </div>
              <button
                onClick={() => setActiveDemo(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Address input & quick chips */}
            <div className="space-y-3">
              <label className="text-xs font-mono text-white/70 block">
                Enter any real-world address to geocode & verify:
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-[#2ECC71] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    placeholder="Type address..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-[#2ECC71]"
                  />
                </div>
                <button
                  onClick={() => handleVerifyAddress()}
                  disabled={isVerifying}
                  className="px-5 py-2.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] disabled:opacity-50 text-black font-semibold text-xs font-mono uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1.5"
                >
                  {isVerifying ? (
                    <span>Verifying...</span>
                  ) : (
                    <>
                      <Search className="w-3.5 h-3.5" />
                      <span>Verify</span>
                    </>
                  )}
                </button>
              </div>

              {/* Sample queries */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[11px] font-mono text-white/40 self-center mr-1">Quick Select:</span>
                {sampleAddresses.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setAddressInput(sample);
                      handleVerifyAddress(sample);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#080809] hover:bg-white/5 text-white/60 hover:text-white border border-white/10 transition-colors truncate max-w-xs"
                  >
                    {sample.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Display */}
            {verificationResult && (
              <div className="bg-[#080809] rounded-2xl p-5 border border-white/10 space-y-4 font-mono text-xs">
                
                {/* Confidence Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2ECC71] animate-ping"></span>
                    <span className="font-bold text-[#2ECC71] uppercase tracking-wider">Status: {verificationResult.status}</span>
                  </div>
                  <span className="text-white/60 font-bold">Confidence: {verificationResult.confidence}%</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block">Latitude</span>
                    <span className="text-white font-bold">{verificationResult.lat.toFixed(4)}° N</span>
                  </div>
                  <div className="bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block">Longitude</span>
                    <span className="text-white font-bold">{verificationResult.lng.toFixed(4)}° E</span>
                  </div>
                  <div className="bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block">Edge Latency</span>
                    <span className="text-[#2ECC71] font-bold">{verificationResult.edgeLatency} ms</span>
                  </div>
                  <div className="bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-white/40 uppercase tracking-wider block">DPI Spatial Tag</span>
                    <span className="text-[#F1C40F] font-bold truncate block">{verificationResult.spatialTag}</span>
                  </div>
                </div>

                {/* Simulated Visual Pin Drop Canvas */}
                <div className="h-44 rounded-xl bg-white/[0.02] border border-white/5 relative overflow-hidden flex items-center justify-center p-4">
                  <div className="absolute inset-0 subtle-grid opacity-50" />
                  
                  {/* Visual Radar Rings */}
                  <div className="w-32 h-32 rounded-full border border-[#2ECC71]/30 animate-ping absolute pointer-events-none" />
                  <div className="w-20 h-20 rounded-full border border-[#2ECC71]/40 animate-pulse absolute pointer-events-none" />
                  
                  {/* Pin drop marker */}
                  <div className="relative z-10 flex flex-col items-center gap-1.5">
                    <div className="p-2 rounded-full bg-[#2ECC71] text-black shadow-lg shadow-[#2ECC71]/40 animate-bounce">
                      <MapPin className="w-5 h-5 fill-current" />
                    </div>
                    <div className="bg-[#080809] px-3 py-1 rounded-full border border-[#2ECC71]/50 text-[11px] text-[#2ECC71] font-bold shadow-md">
                      {verificationResult.address.split(',')[0]} (Verified Pin)
                    </div>
                  </div>
                </div>

              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-white/40 font-mono">Live deploy running on Render Cloud</span>
              <a
                href="https://holosense-global-server.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono font-semibold text-[#2ECC71] hover:underline flex items-center gap-1 uppercase tracking-wider"
              >
                <span>Launch Full Platform</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* --- MODAL 2: REAL-TIME SOCKET CHAT SIMULATOR --- */}
      {activeDemo === 'chat' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-2xl relative">
            
            <div className="flex items-start justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#2ECC71]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base">WebSocket Real-Time Testbench</h3>
                  <p className="text-[11px] text-[#2ECC71] font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC71] animate-pulse" />
                    JWT Secure Channel • Low Latency Mode
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveDemo(null)}
                className="p-1.5 rounded-lg bg-white/5 text-white/60 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat message window */}
            <div className="bg-[#080809] rounded-2xl p-4 border border-white/10 h-64 overflow-y-auto space-y-3 font-mono text-xs">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-[#2ECC71] text-black font-semibold rounded-tr-none'
                        : 'bg-white/[0.04] text-white/90 border border-white/10 rounded-tl-none font-light'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-white/40 mt-0.5 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Message input */}
            <form onSubmit={handleSendChat} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a broadcast message..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#080809] border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-[#2ECC71]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black font-semibold text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <p className="text-[11px] font-mono text-white/40 text-center">
              Engineered with Node.js, WebSockets, JWT middleware & sub-50ms event broadcasting.
            </p>
          </div>
        </div>
      )}

      {/* --- MODAL 3: PROJECT ARCHITECTURE DEEP DIVE --- */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl w-full max-w-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#2ECC71] bg-white/5 px-2.5 py-0.5 rounded border border-[#2ECC71]/30">
                  {activeProjectModal.category}
                </span>
                <h3 className="text-2xl font-light text-white mt-2">{activeProjectModal.title}</h3>
                <p className="text-xs text-white/40 font-mono mt-0.5">{activeProjectModal.subtitle}</p>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Architecture Pipeline */}
            {activeProjectModal.architectureDetails && (
              <div className="bg-[#080809] p-4 rounded-2xl border border-white/10 space-y-2">
                <span className="text-xs font-mono font-bold text-white/80 flex items-center gap-1.5 uppercase tracking-wider">
                  <Layers className="w-4 h-4 text-[#2ECC71]" />
                  System Architecture Pipeline
                </span>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs font-mono text-[#2ECC71] leading-relaxed">
                  {activeProjectModal.architectureDetails}
                </div>
              </div>
            )}

            {/* Detailed Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-white/80 font-mono uppercase tracking-wider">Core Technical Achievements</h4>
              <div className="space-y-2.5">
                {activeProjectModal.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-white/70 bg-[#080809] p-3 rounded-xl border border-white/5 font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#2ECC71] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider">Libraries, Protocols & Infrastructure</h4>
              <div className="flex flex-wrap gap-1.5">
                {activeProjectModal.tools.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-mono bg-[#080809] text-white/70 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <a
                href={activeProjectModal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono font-semibold uppercase tracking-wider border border-white/10 flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {activeProjectModal.liveUrl && (
                <a
                  href={activeProjectModal.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#2ECC71] hover:bg-[#27ae60] text-black text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <span>Launch Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
