import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Brain, 
  Rocket, 
  Globe, 
  Code2, 
  ShieldCheck, 
  Users, 
  LogOut, 
  LogIn, 
  ChevronRight,
  GraduationCap,
  Calendar,
  Gamepad2,
  Menu,
  X
} from 'lucide-react';
import { auth, signInWithGoogle, logout, onAuthStateChanged, User } from './lib/firebase';

const LAYOUT_VARIANTS = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState('accueil');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { id: 'accueil', label: 'Accueil', icon: Globe },
    { id: 'activites', label: 'Activités', icon: Calendar },
    { id: 'membres', label: 'Membres', icon: Users },
  ];

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#03050b] text-[#eef5ff] selection:bg-cyan-500/30 overflow-x-hidden font-sans relative">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-20" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[150px] rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-blur py-3 shadow-2xl shadow-cyan-900/20' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 cursor-pointer group" 
            onClick={() => setActiveSection('accueil')}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center p-1.5 shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-110 group-hover:rotate-3">
              <img 
                src="https://picsum.photos/seed/tech-logo-1/200/200" 
                alt="Logo" 
                className="w-full h-full object-contain rounded-xl border border-white/20"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter gradient-text leading-none drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                CELLULE
              </span>
              <span className="text-[10px] uppercase tracking-[5px] text-cyan-400 font-black mt-1 opacity-70">NUMÉRIQUE</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveSection(link.id)}
                    className={`relative px-2 py-1 text-sm font-black uppercase tracking-widest transition-all hover:text-cyan-400 ${activeSection === link.id ? 'text-cyan-400' : 'text-slate-400'}`}
                  >
                    {link.label}
                    {activeSection === link.id && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="h-6 w-[1px] bg-white/10" />

            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-slate-800/50 backdrop-blur-md px-4 py-1.5 rounded-2xl border border-white/10 shadow-inner">
                  <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-6 h-6 rounded-lg ring-1 ring-cyan-500/30" referrerPolicy="no-referrer" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-tighter">{user.displayName?.split(' ')[0]}</span>
                </div>
                <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl shadow-lg hover:bg-white/10 hover:border-cyan-500/50 transition-all group"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-200">Connexion</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-indigo-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden shadow-lg"
            >
              <div className="p-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setActiveSection(link.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-4 text-lg font-medium p-3 rounded-xl transition-colors ${activeSection === link.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}`}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.label}
                  </button>
                ))}
                <div className="pt-4 border-t border-slate-100">
                  {user ? (
                    <div className="flex items-center justify-between p-3">
                      <div className="flex items-center gap-3">
                        <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                        <span className="font-semibold text-slate-900">{user.displayName}</span>
                      </div>
                      <button onClick={handleLogout} className="p-2 text-red-500">
                        <LogOut className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={handleLogin}
                      className="w-full flex items-center justify-center gap-2 bg-white border border-slate-300 px-4 py-3 rounded-xl shadow-sm hover:shadow-md hover:border-slate-400 transition-all font-semibold text-slate-700"
                    >
                      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                      S'inscrire avec Google
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>


      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          {activeSection === 'accueil' && (
            <motion.section 
              key="accueil"
              {...LAYOUT_VARIANTS}
              transition={{ duration: 0.5 }}
              className="space-y-20"
            >
              {/* Hero Section */}
              <div className="flex flex-col items-center text-center space-y-12 py-12 md:py-20 lg:flex-row lg:text-left lg:items-center">
                <div className="lg:w-1/2 space-y-8 z-10">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-3 bg-cyan-500/10 border border-cyan-400/20 px-5 py-2 rounded-2xl text-cyan-400 text-[10px] font-black uppercase tracking-[3px] shadow-[0_0_20px_rgba(6,182,212,0.1)]"
                  >
                    <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,1)]" />
                    Propulsez votre futur numérique
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-white drop-shadow-2xl"
                  >
                    Forgez le <br />
                    <span className="gradient-text drop-shadow-sm px-2">Futur.</span>
                  </motion.h1>
                  
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed font-medium"
                  >
                    L'épicentre de l'innovation technologique. Rejoignez un écosystème d'élite dédié à la maîtrise des outils de demain et à l'excellence numérique de haut niveau.
                  </motion.p>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-5 pt-4">
                    <button onClick={() => setActiveSection('activites')} className="btn-cyber btn-cyber-primary text-sm px-10 group">
                      Consulter le Hub <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    {!user && (
                      <button onClick={handleLogin} className="btn-cyber btn-cyber-outline text-sm px-10">
                        Accès Cellule
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:w-1/2 relative mt-20 lg:mt-0 px-4 group">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse transition-all group-hover:bg-cyan-500/20" />
                   <motion.div 
                     initial={{ rotateY: 15, rotateX: 5, scale: 0.9, opacity: 0 }}
                     animate={{ rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }}
                     transition={{ duration: 1, delay: 0.4 }}
                     className="relative bg-slate-900 border-2 border-cyan-500/30 p-3 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden animate-float"
                   >
                      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-indigo-500/20 mix-blend-overlay" />
                      <img 
                        src="https://picsum.photos/seed/cyber-tech/1200/800" 
                        alt="Digital Workplace" 
                        className="w-full rounded-[1.8rem] relative z-10 grayscale hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-8 right-8 z-20 flex gap-3">
                         <div className="w-12 h-12 rounded-full bg-cyan-500/20 backdrop-blur-md border border-cyan-400/50 flex items-center justify-center text-cyan-400">
                            <Cpu className="w-6 h-6" />
                         </div>
                         <div className="w-12 h-12 rounded-full bg-indigo-500/20 backdrop-blur-md border border-indigo-400/50 flex items-center justify-center text-indigo-400">
                            <Brain className="w-6 h-6" />
                         </div>
                      </div>
                   </motion.div>
                </div>
              </div>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { icon: Brain, title: "IA Avancée", desc: "Neuro-systèmes et modèles prédictifs haute performance pour l'industrie 4.0.", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
                  { icon: Rocket, title: "Innovation", desc: "Protocoles expérimentaux et déploiements de solutions technologiques de rupture.", color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" },
                  { icon: Globe, title: "Écosystème", desc: "Connectivité globale et synergies entre les talents de la tech mondiale.", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
                  { icon: Code2, title: "Neural Ops", desc: "Architectures logicielles auto-correctrices et systèmes de déploiement autonomes.", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    whileHover={{ y: -10, borderColor: 'rgba(6, 182, 212, 0.5)' }}
                    className={`glass-card group border ${item.color}`}
                  >
                    <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/10 group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-black mb-3 text-white tracking-tight">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-white/5 pl-4">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Statistics Section */}
              <div className="bg-slate-900/40 border border-white/5 rounded-[3rem] p-12 grid grid-cols-2 md:grid-cols-4 gap-8 backdrop-blur-sm">
                {[
                  { label: "Projets Déployés", value: "150+" },
                  { label: "Heures de Workshop", value: "4.2k" },
                  { label: "Membres d'Élite", value: "850" },
                  { label: "Score de Précision IA", value: "99.4%" }
                ].map((stat, i) => (
                  <div key={i} className="text-center space-y-2">
                    <p className="text-4xl md:text-5xl font-black text-white">{stat.value}</p>
                    <p className="text-xs font-bold text-cyan-400 uppercase tracking-[3px] opacity-60">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Mission & Vision Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                 <div className="space-y-8">
                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase underline decoration-cyan-500 decoration-4 underline-offset-8">Notre Mission</h2>
                    <p className="text-slate-400 text-lg leading-relaxed font-medium">
                       La Cellule Numérique a pour vocation de démocratiser l'accès aux technologies de pointe. Nous croyons en une innovation responsable, éthique et accessible à tous les talents passionnés.
                    </p>
                    <div className="space-y-4">
                       {[
                         "Excellence technique constante",
                         "Collaboration interdisciplinaire",
                         "Innovation à impact social",
                         "Éthique de l'Intelligence Artificielle"
                       ].map((mission, i) => (
                         <div key={i} className="flex items-center gap-4 text-slate-300 font-bold group">
                            <div className="w-2 h-2 rounded-full bg-cyan-500 group-hover:scale-150 transition-transform" />
                            {mission}
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 group">
                    <img 
                      src="https://picsum.photos/seed/vision/800/600" 
                      alt="Digital Vision" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay" />
                 </div>
              </div>

            </motion.section>
          )}

          {activeSection === 'activites' && (
            <motion.section 
              key="activites"
              {...LAYOUT_VARIANTS}
              className="space-y-16"
            >
              <div className="text-center space-y-6">
                <h2 className="text-5xl font-black text-white tracking-tighter">Calendrier <span className="gradient-text">Opérationnel</span></h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">Engagements tactiques, hackathons synchrones et meetups de convergence.</p>
              </div>

              <div className="space-y-10">
                {[
                  { date: "12-14 MARS", title: "Protocol IA-SYNC", location: "HORIZON CORE", capacity: "75%", color: "border-cyan-500/20 text-cyan-400 bg-cyan-500/5", status: "ACTIF", url: "https://docs.google.com/forms/d/e/1FAIpQLSfD_XG_Z5qVl0Xv_8_-_-_-_-_-_-_/viewform" },
                  { date: "28 AVRIL", title: "Quantum Master Link", location: "NODE LAB", capacity: "90%", color: "border-blue-500/20 text-blue-400 bg-blue-500/5", status: "SATURÉ", url: "https://docs.google.com/forms/d/e/1FAIpQLSfD_XG_Z5qVl0Xv_8_-_-_-_-_-_-_/viewform" },
                  { date: "10-12 JUIN", title: "Game Jam: CYBER-GRID", location: "CREATIVE HUB", capacity: "60%", color: "border-indigo-500/20 text-indigo-400 bg-indigo-500/5", status: "OUVERT", url: "https://docs.google.com/forms/d/e/1FAIpQLSfD_XG_Z5qVl0Xv_8_-_-_-_-_-_-_/viewform" }
                ].map((event, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 15 }}
                    className="glass-card flex flex-col lg:flex-row items-center gap-10 p-10 group relative border-white/5 hover:border-cyan-500/30 overflow-hidden"
                  >
                    <div className={`flex flex-col items-center justify-center border-2 ${event.color} rounded-[2rem] w-40 h-32 shrink-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]`}>
                      <span className="text-xs font-black uppercase tracking-[4px] opacity-60">{event.date.split(' ')[1]}</span>
                      <span className="text-4xl font-black tracking-tighter">{event.date.split(' ')[0]}</span>
                    </div>
                    
                    <div className="flex-1 space-y-5 text-center lg:text-left">
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">
                        <h3 className="text-3xl font-black text-white group-hover:text-cyan-400 transition-colors tracking-tight uppercase">{event.title}</h3>
                        <span className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-[3px] border ${event.color}`}>{event.status}</span>
                      </div>
                      <div className="flex items-center justify-center lg:justify-start gap-8 text-slate-400 font-bold text-xs uppercase tracking-widest">
                        <span className="flex items-center gap-3 text-cyan-400/70"><Calendar className="w-5 h-5" /> 2026.04.14</span>
                        <span className="flex items-center gap-3 text-cyan-400/70"><Globe className="w-5 h-5" /> {event.location}</span>
                      </div>
                    </div>

                    <div className="w-full lg:w-72 space-y-4">
                       <div className="flex justify-between text-[10px] font-black text-cyan-400/50 uppercase tracking-[4px]">
                         <span>ALLOCATION</span>
                         <span className="text-cyan-400">{event.capacity}</span>
                       </div>
                       <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-[2px]">
                         <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: event.capacity }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-cyan-600 to-blue-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]" 
                         />
                       </div>
                    </div>

                    <a 
                      href={event.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-10 py-4 bg-cyan-600/10 border border-cyan-500/30 text-cyan-400 font-black text-xs uppercase tracking-[3px] rounded-2xl hover:bg-cyan-500 hover:text-white transition-all whitespace-nowrap shadow-lg inline-block text-center"
                    >
                      S'INSCRIRE
                    </a>
                    
                    <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/5 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-cyan-500/10 transition-all" />
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {activeSection === 'membres' && (
            <motion.section 
              key="membres"
              {...LAYOUT_VARIANTS}
              className="space-y-24"
            >
              <div className="text-center space-y-8">
                <motion.h2 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-6xl font-black text-white tracking-tighter uppercase"
                >
                  Unités <span className="gradient-text">Techniques</span>
                </motion.h2>
                <p className="text-slate-400 text-xl max-w-3xl mx-auto font-medium">L'avant-garde Horizon : une synergie de talents pilotant les paradigmes de demain.</p>
              </div>

              {[
                {
                  category: "DIRECTION STRATÉGIQUE",
                  members: [
                    { name: "Unité-01: Léa K.", role: "DIRECTRICE TECH", bio: "Architecte de systèmes neuronaux distribués et experte cloud.", img: "https://picsum.photos/seed/lea/300/400" },
                    { name: "Unité-03: Sophia R.", role: "STRATÉGIE CYBER", bio: "Pionnière de la cryptographie post-quantique.", img: "https://picsum.photos/seed/sophia/300/400" },
                  ]
                },
                {
                  category: "DÉVELOPPEMENT & INGÉNIERIE",
                  members: [
                    { name: "Unité-02: Marc D.", role: "INGÉNIEUR LEAD", bio: "Expert en protocoles Web3 et smart-contracts.", img: "https://picsum.photos/seed/marc/300/400" },
                    { name: "Unité-05: David B.", role: "BACKEND OPS", bio: "Gestionnaire d'infrastructures de données massives.", img: "https://picsum.photos/seed/david/300/400" },
                    { name: "Unité-06: Sarah L.", role: "FRONTEND ARCHITECT", bio: "Maîtresse des interfaces réactives et immersives.", img: "https://picsum.photos/seed/sarah/300/400" },
                    { name: "Unité-07: Kevin M.", role: "FULLSTACK DEV", bio: "Expert en intégration continue et déploiement.", img: "https://picsum.photos/seed/kevin/300/400" },
                  ]
                },
                {
                  category: "DESIGN & EXPÉRIENCE",
                  members: [
                    { name: "Unité-04: Rayan E.", role: "LAB MÉDIA", bio: "Concepteur de méta-réalités synchrones.", img: "https://picsum.photos/seed/rayan/300/400" },
                    { name: "Unité-08: Emma V.", role: "UX SPECIALIST", bio: "Optimisation des flux cognitifs utilisateurs.", img: "https://picsum.photos/seed/emma/300/400" }
                  ]
                }
              ].map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-12">
                  <div className="flex items-center gap-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
                    <h3 className="text-xs font-black text-cyan-400 uppercase tracking-[6px] bg-cyan-900/10 px-6 py-2 rounded-full border border-cyan-500/20">{group.category}</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {group.members.map((member, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ y: -10 }}
                        className="glass-card p-0 overflow-hidden group shadow-xl border-white/5 hover:border-cyan-500/30 bg-[#0a0f1a]/40"
                      >
                        <div className="relative h-64 overflow-hidden">
                          <img 
                            src={member.img} 
                            alt={member.name} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#03050b] to-transparent" />
                        </div>
                        <div className="p-8 space-y-4">
                          <div>
                            <h4 className="text-xl font-black text-white tracking-tight">{member.name}</h4>
                            <p className="text-cyan-400 text-[9px] font-black uppercase tracking-[3px] mt-1.5">{member.role}</p>
                          </div>
                          <p className="text-slate-400 text-xs leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">"{member.bio}"</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="bg-gradient-to-br from-cyan-600/20 to-blue-900/20 border-2 border-cyan-500/30 rounded-[4rem] p-16 text-center space-y-10 relative overflow-hidden backdrop-blur-xl group">
                 <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
                 <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full animate-pulse" />
                 <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full animate-pulse delay-700" />
                 
                 <h3 className="text-5xl font-black tracking-tighter text-white relative z-10 uppercase">Indexation de Talents</h3>
                 <p className="text-slate-300 text-xl max-w-2xl mx-auto relative z-10 leading-relaxed font-medium">Rejoignez le cluster d'innovation. Débloquez vos privilèges opérationnels maintenant.</p>
                 
                 <div className="relative z-10 flex flex-wrap justify-center gap-8">
                    <button 
                      onClick={() => setActiveSection('activites')}
                      className="btn-cyber btn-cyber-outline text-sm px-14 py-5 border-white/20 text-white hover:border-white/40"
                    >
                      EXPLORER LE NŒUD
                    </button>
                 </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 mt-32 py-20 px-8 bg-[#03050b]">
        <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-10">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center p-1 shadow-lg shadow-cyan-500/20">
                  <img 
                    src="https://picsum.photos/seed/tech-logo-1/200/200" 
                    alt="Logo" 
                    className="w-full h-full object-contain rounded-lg border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-3xl font-black tracking-tighter text-white uppercase">Cellule Numérique</span>
             </div>
             <p className="text-slate-400 text-lg leading-relaxed max-w-md font-medium">
                La plateforme innovante pour le développement des compétences technologiques. Connectez-vous à la grille de l'innovation mondiale et transformez vos idées en réalité.
             </p>
             <div className="flex gap-10">
                <div className="space-y-1">
                   <p className="text-2xl font-black text-white">2.4k+</p>
                   <p className="text-[10px] text-cyan-400 uppercase tracking-widest font-black">Membres Actifs</p>
                </div>
                <div className="space-y-1">
                   <p className="text-2xl font-black text-white">98%</p>
                   <p className="text-[10px] text-cyan-400 uppercase tracking-widest font-black">Taux de Réussite</p>
                </div>
             </div>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[11px] uppercase tracking-[4px] text-white font-black opacity-40">Système</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-400">
              <li><button onClick={() => setActiveSection('accueil')} className="hover:text-cyan-400 transition-all flex items-center gap-3 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1" /> CŒUR</button></li>
              <li><button onClick={() => setActiveSection('activites')} className="hover:text-cyan-400 transition-all flex items-center gap-3 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1" /> HUB</button></li>
            </ul>
          </div>

                <div className="space-y-10">
            <h4 className="text-[11px] uppercase tracking-[4px] text-white font-black opacity-40">Protocole de Synchronisation</h4>
            <div className="space-y-6">
              {!user ? (
                <button onClick={handleLogin} className="w-full btn-cyber btn-cyber-primary text-[10px] px-8 py-4 justify-center">
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                  INITIALISER LA CONNEXION
                </button>
              ) : (
                <div className="bg-cyan-500/10 border border-cyan-500/20 p-6 rounded-3xl w-full flex items-center gap-5 group">
                  <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-12 h-12 rounded-xl ring-2 ring-cyan-500 group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-white text-sm font-black uppercase tracking-tight">{user.displayName?.split(' ')[0]}</p>
                    <p className="text-cyan-400 text-[10px] font-black uppercase tracking-widest opacity-70">SESSION AUTORISÉE</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-black uppercase tracking-[3px] text-slate-500">
          <span>[© 2026] CELLULE NUMÉRIQUE OPS. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="hover:text-cyan-400 transition-colors">CONFIDENTIALITÉ</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">CONDITIONS</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">CODE-SOURCE</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">COMMUNAUTÉ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

