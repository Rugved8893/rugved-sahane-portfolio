import React from "react";
import { User, Shield, Compass, Sparkles, Award, Star, Mail, Phone, MapPin, Github, Linkedin, CheckCircle, Activity } from "lucide-react";

export default function About() {
  const profileDetails = {
    tagline: "Building reliable software solutions through Java development, software testing, and modern web technologies.",
    careerObjective: "I am a Bachelor of Computer Science graduate with a strong interest in Software Testing, Java Development, and Web Technologies. I have hands-on experience working with Java, MySQL, Selenium, HTML, CSS, React.js, and Node.js through academic and personal projects. Currently, I am seeking internships and entry-level opportunities where I can contribute my skills while gaining practical industry experience.",
    educationDetail: "University of Mumbai — Bachelor of Science in Computer Science (2023 – 2026) | Finished with a Cumulative GPA of 8.38/10.",
    personalDetails: [
      { label: "Email", value: "rugvedsahane189@gmail.com", link: "mailto:rugvedsahane189@gmail.com", icon: <Mail className="w-4 h-4 text-cyan-400" /> },
      { label: "Phone", value: "+91 9322129573", link: "tel:9322129573", icon: <Phone className="w-4 h-4 text-emerald-400" /> },
      { label: "Location", value: "Mumbai, Maharashtra, India", icon: <MapPin className="w-4 h-4 text-purple-400" /> },
      { label: "GitHub", value: "github.com/Rugved8893", link: "https://github.com/Rugved8893", icon: <Github className="w-4 h-4 text-cyan-400" /> },
      { label: "LinkedIn", value: "linkedin.com/in/rugved-s-sahane", link: "https://linkedin.com/in/rugved-s-sahane/", icon: <Linkedin className="w-4 h-4 text-blue-400" /> }
    ],
    hobbies: ["Cricket", "Watching Sci-Fi Series", "Learning emerging AI Tools", "Refactoring code algorithms"]
  };

  const milestones = [
    {
      year: "2026",
      title: "Bachelor of Science in Computer Science Secondary Degree",
      sub: "University of Mumbai",
      desc: "Graduated with strong foundations in object-oriented structures, database structures, web programming, and testing practices. Scored high 8.38 CGPA.",
      icon: <Award className="w-4 h-4 text-cyan-400" />
    },
    {
      year: "2025",
      title: "Completed Agile Technical Internships & Web Architectures",
      sub: "Personal Milestone",
      desc: "Architected modern decentralized portals including his signature BookBridge Marketplace and implemented rigorous Selenium assertions for validation frameworks.",
      icon: <Compass className="w-4 h-4 text-emerald-400" />
    },
    {
      year: "2024",
      title: "Acquired Core Professional Certifications",
      sub: "Technical Excellence",
      desc: "Certified in Python & AI, Programming in C# Certification, Cloud Computing & DevOps, and Data Structures & Algorithms in C++.",
      icon: <Shield className="w-4 h-4 text-purple-400" />
    },
    {
      year: "2023",
      title: "Commenced Academic Pathway",
      sub: "Mumbai",
      desc: "Discovered algorithmic affinity. Began building desktop utilities in Java, databases in MySQL, and writing efficient queries.",
      icon: <Sparkles className="w-4 h-4 text-amber-400" />
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-transparent overflow-hidden border-t border-white/5 relative z-10">
      
      {/* Background Decor */}
      <div className="absolute top-[30%] right-[-10%] w-[300px] h-[300px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Profile Blueprint</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            About Rugved Sahane
          </h2>
          <p className="text-slate-400 mt-2 font-mono text-xs tracking-wide">
            Bachelor of Computer Science &middot; Quality Assurance Engineer &middot; Java Developer
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* PROFILE CARD & BIO STATS */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-blue-600" />
              
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>Professional Objective</span>
              </h3>
              
              <p className="text-cyan-450 font-bold text-sm md:text-base leading-relaxed italic mb-6">
                &ldquo;{profileDetails.tagline}&rdquo;
              </p>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed space-y-4 font-sans">
                {profileDetails.careerObjective}
              </p>

              {/* STATS COUNT GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800/60">
                <div>
                  <h4 className="text-2xl font-extrabold text-white font-mono">8.38</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Course CGPA</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-white font-mono">05</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Key Certs</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-white font-mono">100%</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Test Coverage</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-white font-mono">Java</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Core Strength</p>
                </div>
              </div>
            </div>

            {/* QUICK CONTACT MATRIX & HOBBIES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Contact card */}
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <h4 className="text-sm font-sans uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-white/5 flex items-center space-x-1.5">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Verify Identity</span>
                </h4>
                <ul className="space-y-3.5">
                  {profileDetails.personalDetails.map((det, index) => (
                    <li key={index} className="flex items-center space-x-3 text-xs">
                      <div className="p-1.5 rounded-lg bg-black/45 border border-white/5">
                        {det.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono select-none">{det.label}</span>
                        {det.link ? (
                          <a href={det.link} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 truncate block font-mono font-medium">
                            {det.value}
                          </a>
                        ) : (
                          <span className="text-slate-300 truncate block font-sans font-medium">{det.value}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hobbies list */}
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                <h4 className="text-sm font-sans uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-white/5 flex items-center space-x-1.5">
                  <Star className="w-4 h-4 text-amber-400" />
                  <span>Interests & Hobbies</span>
                </h4>
                <ul className="space-y-3">
                  {profileDetails.hobbies.map((hob, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5 text-slate-300 text-xs font-sans">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="font-medium">{hob}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 p-3 rounded-xl bg-cyan-950/20 border border-cyan-900/30 text-[11px] text-cyan-300/80 font-serif italic text-center">
                  &ldquo;A passionate critical thinker always looking to simplify complexities.&rdquo;
                </div>
              </div>

            </div>
          </div>

          {/* CHRONOLOGICAL TIMELINE PATHWAY */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
                <span>Academic Timeline</span>
              </h3>

              <div className="relative pl-6 border-l-2 border-white/5 space-y-8 py-2">
                {milestones.map((mil, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Circle Node Pin */}
                    <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-[#05070a] border border-white/10 flex items-center justify-center transition-colors group-hover:border-cyan-400 group-hover:bg-cyan-950/40 z-10 shadow-lg">
                      {mil.icon}
                    </div>

                    <div className="space-y-1">
                      {/* Year Indicator */}
                      <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-900/40 text-cyan-300 border border-cyan-800/30">
                        {mil.year}
                      </span>
                      
                      <h4 className="text-sm font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors pt-1">
                        {mil.title}
                      </h4>
                      
                      <p className="text-[11px] text-slate-500 font-mono tracking-wider">
                        {mil.sub}
                      </p>
                      
                      <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1.5">
                        {mil.desc}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
