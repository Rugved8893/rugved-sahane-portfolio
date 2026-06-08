import React, { useState } from "react";
import { Cpu, CheckCircle, Code2, Layers, Wrench, Shield, CircleDot, UserCheck, Star } from "lucide-react";

type Category = "all" | "languages" | "testing_frameworks" | "databases" | "tools" | "soft_skills";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<Category>("all");

  const skillCategories = [
    { id: "all", name: "All Expertise", icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: "languages", name: "Programming", icon: <Code2 className="w-3.5 h-3.5" /> },
    { id: "testing_frameworks", name: "QA & Frameworks", icon: <Layers className="w-3.5 h-3.5" /> },
    { id: "databases", name: "Databases & AI", icon: <CircleDot className="w-3.5 h-3.5" /> },
    { id: "tools", name: "Systems & Tools", icon: <Wrench className="w-3.5 h-3.5" /> },
    { id: "soft_skills", name: "Core Soft Skills", icon: <UserCheck className="w-3.5 h-3.5" /> }
  ];

  const skillData = [
    // Languages
    { name: "Java (OOPs, Collections, Standard SE)", level: 88, category: "languages", note: "Strong core concept knowledge & algorithmic logic" },
    { name: "JavaScript (ES6+, Async, DOM)", level: 82, category: "languages", note: "Integrated for functional UI & full-stack development" },
    { name: "SQL (DDL, DML, Joins, subqueries)", level: 85, category: "languages", note: "Complex queries, indexing & schema structure" },
    { name: "HTML5 / CSS3", level: 90, category: "languages", note: "Modern layout, styling semantics & responsive views" },

    // Frameworks & Testing
    { name: "Selenium WebDriver & Automation", level: 86, category: "testing_frameworks", note: "Writing robust UI assertions, test cases & automation scripts" },
    { name: "React.js Framework", level: 84, category: "testing_frameworks", note: "State architectures, Custom Hooks & component rendering" },
    { name: "Node.js & Express.js", level: 78, category: "testing_frameworks", note: "Designing REST endpoints, request routing & file system db" },
    { name: "REST API Architecture", level: 82, category: "testing_frameworks", note: "Payload validation, status code configurations & fetch models" },

    // Databases & AI
    { name: "MySQL Datastore", level: 85, category: "databases", note: "Relational modeling, constraint keys & connection pools" },
    { name: "AI Tools & Prompt Engineering", level: 80, category: "databases", note: "Generative automation pipelines & automated debugging helper" },

    // Tools
    { name: "Git & Source Versioning", level: 85, category: "tools", note: "Collaborying, push/pull actions, merging & branch handling" },
    { name: "GitHub Repository Host", level: 86, category: "tools", note: "Hosting codes, managing releases & portfolio display" },
    { name: "VS Code Editor", level: 90, category: "tools", note: "Primary IDE for react-vite & full-stack files" },
    { name: "Eclipse IDE", level: 80, category: "tools", note: "Configured for core Java development & debugging tests" },
    { name: "Microsoft Suite (Edge, Word)", level: 85, category: "tools", note: "Design document writing & technical product layout" },

    // Soft Skills
    { name: "Analytical Problem Solving", level: 90, category: "soft_skills", note: "Dissecting complex bugs & formulating efficient algorithms" },
    { name: "Technical Leadership", level: 80, category: "soft_skills", note: "Guided academic workspaces & team project structure" },
    { name: "Collaborative Teamwork", level: 88, category: "soft_skills", note: "Excellent communicator, proactive task division & code reviews" },
    { name: "Continuous Self Learning", level: 92, category: "soft_skills", note: "Adapting quickly to emerging frameworks & tools" },
    { name: "Agile Adaptability", level: 86, category: "soft_skills", note: "Highly adaptable under tight project schedules & environment targets" }
  ];

  const filteredSkills = activeTab === "all" 
    ? skillData 
    : skillData.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="py-24 relative bg-transparent border-t border-white/5 overflow-hidden relative z-10">
      
      {/* Background radial highlight */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-900/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>Abilities & Matrix</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Technical Competencies
          </h2>
          <p className="text-slate-400 mt-3 text-sm max-w-2xl mx-auto">
            Comprehensive categorization of Rugved's technical suite. Click tabs to examine specialized parameters.
          </p>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as Category)}
              className={`px-4 py-2.5 rounded-xl border text-xs md:text-sm font-sans tracking-wide transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-cyan-500 text-black font-bold border-cyan-400 shadow-lg shadow-cyan-500/15"
                  : "bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* HIGHLIGHT CIRCULAR PROGRESS METERS (JAVA, Q/A, WEB) */}
        {activeTab === "all" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            
            {/* Core java */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group backdrop-blur-md">
              <div className="absolute top-3 right-3 p-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
                <Star className="w-4 h-4 fill-amber-500/20" />
              </div>
              <div className="flex items-center space-x-4">
                {/* Simulated circle SVG */}
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" className="stroke-[#05070a]/40" strokeWidth="4" fill="transparent" />
                    <circle cx="32" cy="32" r="28" className="stroke-amber-500" strokeWidth="4" fill="transparent" strokeDasharray={176} strokeDashoffset={176 - (176 * 88) / 100} />
                  </svg>
                  <span className="absolute text-xs font-mono font-bold text-white">88%</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-200">Core Java Development</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">Multi-Threading & OOPs</p>
                </div>
              </div>
            </div>

            {/* QA Testing */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group backdrop-blur-md">
              <div className="absolute top-3 right-3 p-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                <Shield className="w-4 h-4" />
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" className="stroke-[#05070a]/40" strokeWidth="4" fill="transparent" />
                    <circle cx="32" cy="32" r="28" className="stroke-emerald-400" strokeWidth="4" fill="transparent" strokeDasharray={176} strokeDashoffset={176 - (176 * 86) / 100} />
                  </svg>
                  <span className="absolute text-xs font-mono font-bold text-white">86%</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-200">Software Assertions</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">Selenium Webdriver QA</p>
                </div>
              </div>
            </div>

            {/* Web architectures */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group backdrop-blur-md">
              <div className="absolute top-3 right-3 p-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Code2 className="w-4 h-4" />
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" className="stroke-[#05070a]/40" strokeWidth="4" fill="transparent" />
                    <circle cx="32" cy="32" r="28" className="stroke-cyan-400" strokeWidth="4" fill="transparent" strokeDasharray={176} strokeDashoffset={176 - (176 * 84) / 100} />
                  </svg>
                  <span className="absolute text-xs font-mono font-bold text-white">84%</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-200">Full Stack Javascript</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">React + Node + SQL APIs</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SKILLS DETAIL BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between backdrop-blur-sm"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-white tracking-wide">{skill.name}</span>
                  <span className="text-xs font-mono font-semibold text-cyan-400">{skill.level}%</span>
                </div>
                
                {/* Interactive bar chassis */}
                <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mb-3">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              <div className="flex items-start space-x-2 text-slate-400">
                <div className="w-1.5 h-1.5 bg-slate-600 rounded-full shrink-0 mt-1.5" />
                <p className="text-xs text-slate-500 font-sans tracking-tight leading-relaxed">
                  {skill.note}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
