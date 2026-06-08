import React from "react";
import { Award, ShieldCheck, Cpu, Code2, Play, BookOpen, GraduationCap } from "lucide-react";

export default function Experience() {
  const certifications = [
    {
      title: "AI Tools and ChatGPT Workshop",
      issuer: "Emerging Tech Workspace",
      desc: "Comprehensive integration of generative technologies, automated validation processes & automated debugging engines.",
      date: "2025",
      icon: <Cpu className="w-5 h-5 text-cyan-400" />
    },
    {
      title: "Python and Artificial Intelligence",
      issuer: "Academic Specialization",
      desc: "Implementation of scikit-learn algorithms, computer vision processors, and NLP tokenizers including deep sentiment classifiers.",
      date: "2024",
      icon: <BookOpen className="w-5 h-5 text-purple-400" />
    },
    {
      title: "Intro to C++ and Data Structures & Algorithms",
      issuer: "Core Computing Board",
      desc: "Algorithmic optimization techniques, memory management, pointers structures, sorting paradigms, and big-O latency profiles.",
      date: "2024",
      icon: <Code2 className="w-5 h-5 text-amber-400" />
    },
    {
      title: "Programming in C# Certification",
      issuer: "Professional Board",
      desc: "Building desktop applications, asynchronous workflows parsing, delegate structures, and LINQ collection filters.",
      date: "2023",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Cloud Computing and DevOps Principles",
      issuer: "Systems Architecture Course",
      desc: "Container pipelines, environment virtualizations, automated test suites, Git actions automation, and cloud deployments serverless structure.",
      date: "2025",
      icon: <Award className="w-5 h-5 text-blue-400" />
    }
  ];

  return (
    <section id="certifications" className="py-24 relative bg-transparent border-t border-white/5 overflow-hidden relative z-10">
      
      {/* Background Decor */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Technical Verifications</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Accredited Certifications
          </h2>
          <p className="text-slate-400 mt-2 text-sm max-w-xl mx-auto">
            Professional badges verifying algorithmic capabilities, cloud integrations, and specialized automated architectures.
          </p>
        </div>

        {/* Certifications GRID Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 relative group flex flex-col justify-between backdrop-blur-sm"
            >
              <div>
                {/* Visual marker */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent group-hover:via-cyan-400/80 transition-all" />

                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                    {cert.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 px-2.5 py-1 rounded bg-black/40 border border-white/5">
                    {cert.date}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm md:text-base font-bold text-white group-hover:text-cyan-330 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] font-mono font-medium text-cyan-400/80 uppercase tracking-widest">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full shrink-0" />
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide">
                  Verified Academic Standard
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
