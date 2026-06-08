import React from "react";
import { GraduationCap, Award, Compass, Heart, BookmarkCheck } from "lucide-react";

export default function Education() {
  const courses = [
    "Object Oriented Programming through Java",
    "Database Management Systems & SQL",
    "Data Structures & Algorithmic Designs",
    "Software Testing Methodology & Core Automation QA",
    "Web Technologies & Architectures (CSS3, JavaScript, React.js)"
  ];

  return (
    <section id="education" className="py-24 relative bg-transparent overflow-hidden border-t border-white/5 relative z-10">
      
      {/* Background radial spotlight */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Foundations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Education Timeline
          </h2>
          <p className="text-slate-400 mt-2 text-sm max-w-xl mx-auto">
            Rigorous computing curriculum completed at University of Mumbai, forming his engineering approach.
          </p>
        </div>

        {/* Timeline Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-blue-600" />
            
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.12em] text-cyan-400 px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-500/25 mb-4 inline-block">
              2023 - 2026 Academic Pathway
            </span>

            <h3 className="text-2xl font-black text-white tracking-tight">
              Bachelor of Science in Computer Science
            </h3>
            <p className="text-slate-300 font-medium font-sans text-sm mt-1">
              University of Mumbai
            </p>

            <p className="text-slate-450 text-sm leading-relaxed mt-4 font-sans">
              Studied core paradigms of systems development, focusing heavily on software engineering lifecycle models, object-oriented Java classes, automation scripts, and database structures.
            </p>

            {/* CURRICULUM ACCORDION BADGES */}
            <div className="mt-6 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500">Selected Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {courses.map((course, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 text-xs text-slate-300 font-sans font-medium flex items-center space-x-2"
                  >
                    <BookmarkCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{course}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* LARGE GP STATS HIGHLIGHT */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden flex flex-col justify-between aspect-video lg:aspect-auto lg:h-full min-h-[280px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-sans uppercase tracking-widest text-slate-500">Cumulative Stat</span>
                <Award className="w-5 h-5 text-amber-500" />
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 font-sans text-[10px] font-bold uppercase tracking-widest">Graduated Cumulative GPA</span>
                <h2 className="text-6xl md:text-7xl font-sans font-extrabold text-white tracking-tighter flex items-baseline">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">8.38</span>
                  <span className="text-2xl text-slate-500 font-normal">/10</span>
                </h2>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 mt-6">
              <p className="text-xs text-cyan-400 leading-relaxed font-sans">
                &ldquo;Demonstrated consistent academic excellence and technical project implementation across seven core semesters.&rdquo;
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
