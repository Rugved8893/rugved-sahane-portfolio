import React, { useState } from "react";
import {
  FolderGit2,
  Github,
  ExternalLink,
  Calendar,
  Code,
} from "lucide-react";
import { Project } from "../types";

const projectData: Project[] = [
  {
    id: "1",
    name: "BookBridge",
    description:
      "A comprehensive digital book marketplace empowering users to trade, rent, and borrow literature.",
    features: [
      "Buy and sell books",
      "Rent academic books",
      "Digital catalog support",
      "Community reviews",
    ],
    techStack: ["React.js", "Node.js", "MySQL", "Tailwind CSS"],
    githubLink: "https://github.com/Rugved8893/BookBridge",
    imageUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2025",
  },
  {
    id: "2",
    name: "AgriGuard AI",
    description:
      "AI-powered agriculture platform helping farmers with crop analysis and recommendations.",
    features: [
      "Crop disease detection",
      "Weather insights",
      "Government schemes support",
      "Farmer assistance tools",
    ],
    techStack: ["React.js", "AI", "Node.js", "Express.js"],
    githubLink: "https://github.com/Rugved8893/AgriGuard-AI",
    imageUrl:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2026",
  },
  {
    id: "3",
    name: "Emotion Detection System",
    description:
      "Machine learning system for detecting emotions using text, voice and facial expressions.",
    features: [
      "Text sentiment analysis",
      "Voice emotion detection",
      "Facial expression recognition",
      "Real-time analytics",
    ],
    techStack: ["Python", "Flask", "Machine Learning", "React"],
    githubLink:
      "https://github.com/Rugved8893/Emotion-Detection-System",
    imageUrl:
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2026",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="py-24 relative bg-transparent overflow-hidden border-t border-white/5 z-10"
    >
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-cyan-900/10 blur-[120px]" />
      <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] rounded-full bg-blue-900/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Projects</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            My Projects
          </h2>

          <p className="text-slate-400 mt-2 text-sm max-w-xl">
            A collection of academic and personal software engineering projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="group rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all overflow-hidden cursor-pointer"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={proj.imageUrl}
                  alt={proj.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />

                <div className="absolute top-4 right-4 px-2 py-1 rounded bg-black/60 text-[10px] text-white flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {proj.dateCreated}
                </div>

                <div className="absolute bottom-4 left-4 p-2 bg-black/60 rounded-xl">
                  <Code className="w-4 h-4 text-cyan-400" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white">
                  {proj.name}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {proj.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded text-[10px] bg-black/40 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-6">
                  <span className="text-cyan-400 text-xs">
                    View Details →
                  </span>

                  <a
                    href={proj.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {activeProject && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-[#05070a] border border-white/10 rounded-3xl max-w-2xl w-full p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                {activeProject.name}
              </h3>

              <p className="text-slate-300 mb-6">
                {activeProject.description}
              </p>

              <ul className="space-y-2 mb-6">
                {activeProject.features?.map((item, index) => (
                  <li key={index} className="text-slate-300 text-sm">
                    • {item}
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center">
                <a
                  href={activeProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-cyan-400"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>

                <button
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}