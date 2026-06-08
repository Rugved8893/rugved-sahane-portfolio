import React, { useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import AdminPanel from "./components/AdminPanel";
import { Terminal, Shield, Menu, X, Code, ExternalLink, Bookmark } from "lucide-react";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Smooth scroll trigger
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Callback to force project reload after Admin CRUD actions
  const triggerProjectRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const navLinks = [
    { name: "About Me", target: "about" },
    { name: "Skills", target: "skills" },
    { name: "Projects", target: "projects" },
    { name: "Certifications", target: "certifications" },
    { name: "Education", target: "education" },
    { name: "Contact", target: "contact" }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] text-white font-sans antialiased overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300 relative">
      
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      {/* ================= STICKY HEADER SYSTEM ================= */}
      <header className="fixed top-0 left-0 w-full z-45 bg-black/20 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between relative z-10">
          
          {/* Brand/Signature */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-sm text-white shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-transform group-hover:scale-105">
              RS
            </div>
            <span className="font-sans text-sm font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Rugved Sahane
            </span>
          </div>

          {/* Regular Wide screen links */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="text-[10px] font-sans tracking-widest font-bold uppercase text-gray-400 hover:text-white transition-all cursor-pointer relative py-1 group"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-x h-[1.5px] bg-cyan-400 group-hover:w-full transition-all duration-200" />
              </button>
            ))}
          </nav>

          {/* Action trigger Admin portal */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="px-5 py-2.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-500/20 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="px-2 py-1.5 bg-slate-900 text-cyan-450 border border-slate-850 rounded-lg text-[10px] uppercase font-mono font-bold tracking-wider"
            >
              Admin
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-900/60 border border-slate-850 rounded-lg cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden px-4 pt-2 pb-6 bg-slate-950 border-b border-slate-900 space-y-3 animate-fadeIn">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="block w-full text-left py-2.5 px-4 text-xs font-mono font-medium text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ================= SECTIONS INJECTION ================= */}
      <main className="pt-8">
        <Hero 
          onScrollToContact={() => scrollToSection("contact")}
          onScrollToProjects={() => scrollToSection("projects")}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
        <About />
        <Skills />
        <Projects onRefreshTrigger={refreshTrigger} />
        <Experience />
        <Education />
        <Contact />
      </main>

      {/* ================= SECURE ADMIN PORTAL OVERLAY ================= */}
      {isAdminOpen && (
        <AdminPanel 
          onClose={() => setIsAdminOpen(false)}
          onProjectChangeTrigger={triggerProjectRefresh}
        />
      )}

      {/* ================= VISUAL FOOTER SYSTEM ================= */}
      <footer className="py-12 bg-black/20 backdrop-blur-md border-t border-white/5 text-slate-400 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm font-bold text-white font-mono">Rugved Sahane</p>
            <p className="text-xs text-slate-500 font-sans max-w-sm">
              Bachelor of Computer Science &middot; Professional Java Specialist & Quality Assurance Engineer.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-cyan-400 cursor-pointer">
              Top
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-cyan-400 cursor-pointer">
              About
            </button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-cyan-400 cursor-pointer">
              Projects
            </button>
            <button onClick={() => setIsAdminOpen(true)} className="hover:text-cyan-400 font-bold border border-white/10 hover:border-cyan-400/30 px-2 py-0.5 rounded bg-white/5 cursor-pointer">
              Admin Suite
            </button>
          </div>

          <div className="text-center md:text-right space-y-1 text-[11px] font-mono">
            <p>&copy; {new Date().getFullYear()} Rugved Sahane. All rights reserved.</p>
            <p className="text-slate-600">Built with React + Node Express REST APIs &middot; Cloud deployment ready</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
