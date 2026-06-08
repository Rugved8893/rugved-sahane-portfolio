import React, { useState, useEffect } from "react";
import { 
  Shield, Key, User, Plus, Edit, Trash2, Mail, ExternalLink, Github, 
  X, Check, AlertCircle, Sparkles, LogOut, CheckCircle, Save, FolderOpen, Calendar, HelpCircle 
} from "lucide-react";
import { Project, ContactMessage } from "../types";

interface AdminPanelProps {
  onClose: () => void;
  onProjectChangeTrigger: () => void;
}

export default function AdminPanel({ onClose, onProjectChangeTrigger }: AdminPanelProps) {
  // Authentication states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(localStorage.getItem("admin_auth_token"));
  const [loginError, setLoginError] = useState<string | null>(null);

  // Projects store states
  const [projects, setProjects] = useState<Project[]>([]);
  const [inbox, setInbox] = useState<ContactMessage[]>([]);
  const [activeTab, setActiveTab] = useState<"projects" | "inbox">("projects");

  // Form states (Add/Edit)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projName, setProjName] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projTech, setProjTech] = useState("");
  const [projFeats, setProjFeats] = useState("");
  const [projGitHub, setProjGitHub] = useState("");
  const [projLive, setProjLive] = useState("");
  const [projImage, setProjImage] = useState("");

  const [notif, setNotif] = useState<{ type: "success" | "error" | null; text: string }>({
    type: null,
    text: ""
  });

  // Login action handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) {
        throw new Error("Invalid username or password");
      }
      const data = await res.json();
      localStorage.setItem("admin_auth_token", data.token);
      setToken(data.token);
      showNotification("success", "Admin session established successfully.");
    } catch (err: any) {
      setLoginError(err.message || "Failed authentication checks");
    }
  };

  // Logout action handler
  const handleLogout = () => {
    localStorage.removeItem("admin_auth_token");
    setToken(null);
    setUsername("");
    setPassword("");
  };

  // Helper notification trigger
  const showNotification = (type: "success" | "error", text: string) => {
    setNotif({ type, text });
    setTimeout(() => {
      setNotif({ type: null, text: "" });
    }, 4000);
  };

  // Fetch admin-protected content
  const loadData = async () => {
    if (!token) return;
    try {
      // Fetch projects
      const resProjects = await fetch("/api/projects");
      if (resProjects.ok) {
        const data = await resProjects.json();
        setProjects(data);
      }

      // Fetch contact inbox
      const resMessages = await fetch("/api/contact/messages", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (resMessages.ok) {
        const data = await resMessages.json();
        setInbox(data);
      }
    } catch (err) {
      console.error("Failed downloading admin databases:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  // Handle Form Submission (Both CREATE & UPDATE CRUD)
  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName || !projDesc) {
      showNotification("error", "Name and specifications description required.");
      return;
    }

    const payload = {
      name: projName,
      description: projDesc,
      techStack: projTech.split(",").map(t => t.trim()).filter(Boolean),
      features: projFeats.split("\n").map(f => f.trim()).filter(Boolean),
      githubLink: projGitHub,
      liveLink: projLive,
      imageUrl: projImage
    };

    try {
      let res;
      if (editingId) {
        // UPDATE (PUT)
        res = await fetch(`/api/projects/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        // CREATE (POST)
        res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      if (!res.ok) {
        throw new Error("Failed performing database CRUD sync.");
      }

      showNotification("success", editingId ? "Project entry updated successfully." : "New project added to database.");
      clearForm();
      loadData();
      onProjectChangeTrigger(); // refresh standard project display
    } catch (err: any) {
      showNotification("error", err.message || "Error submitting to API");
    }
  };

  // Load project values into state to perform edit operations
  const handleStartEdit = (proj: Project) => {
    setEditingId(proj.id);
    setProjName(proj.name);
    setProjDesc(proj.description);
    setProjTech(proj.techStack.join(", "));
    setProjFeats(proj.features.join("\n"));
    setProjGitHub(proj.githubLink);
    setProjLive(proj.liveLink || "");
    setProjImage(proj.imageUrl || "");
  };

  // Handle DELETE CRUD Operation
  const handleDeleteProject = async (id: string) => {
    if (!window.confirm("Permanently delete this project from database? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) {
        throw new Error("Unable to execute delete target");
      }
      showNotification("success", "Project purged successfully.");
      loadData();
      onProjectChangeTrigger();
    } catch (err: any) {
      showNotification("error", err.message || "Deletion error");
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setProjName("");
    setProjDesc("");
    setProjTech("");
    setProjFeats("");
    setProjGitHub("");
    setProjLive("");
    setProjImage("");
  };

  return (
    <div className="fixed inset-0 bg-[#05070a]/80 backdrop-blur-md z-50 overflow-y-auto p-4 md:p-8 flex items-start justify-center">
      
      {/* GLOW DECOR */}
      <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* BODY PANEL CARD */}
      <div className="bg-[#05070a]/95 border border-white/10 rounded-3xl w-full max-w-6xl shadow-2xl relative overflow-hidden z-10 flex flex-col md:min-h-[500px] backdrop-blur-xl">
        
        {/* Glow Header bar */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 via-teal-500 to-blue-500" />

        {/* MODAL TITLE HEADER BAR */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">Recruiter Sandbox & Admin Panel</h2>
              <p className="text-xs text-slate-500 font-mono">Verify full architectural CRUD behaviors instantly.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-3 py-1.5 bg-black/60 hover:bg-black text-slate-450 hover:text-white rounded-full border border-white/10 cursor-pointer text-xs"
          >
            &times; Close
          </button>
        </div>

        {/* ===================== NOT AUTHENTICATED STATE ===================== */}
        {!token ? (
          <div className="flex-1 flex flex-col items-center justify-center py-16 px-6 max-w-md mx-auto space-y-6">
            
            <div className="w-12 h-12 bg-cyan-500/15 border border-cyan-500/25 rounded-full flex items-center justify-center text-cyan-400 animate-pulse">
              <Key className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-lg font-bold text-white">Administrative Inspection Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Access dynamic REST capabilities to simulate actual CRUD deployments. No registration is required. Enter credentials below:
              </p>
            </div>

            {/* Default credential hint */}
            <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl space-y-1 w-full flex flex-col">
              <div className="flex items-center space-x-1.5 text-xs text-cyan-400 font-sans font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Tester Credentials</span>
              </div>
              <div className="flex justify-between font-mono text-xs text-slate-300">
                <span className="text-slate-500">Username:</span>
                <span className="text-cyan-300">admin</span>
              </div>
              <div className="flex justify-between font-mono text-xs text-slate-300 mt-1">
                <span className="text-slate-500">Password:</span>
                <span className="text-cyan-300">admin123</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 w-full">
              <div className="space-y-1.5">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin123"
                  className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all font-sans"
                />
              </div>

              {loginError && (
                <div className="p-3 bg-rose-950/20 border border-rose-900/30 text-rose-450 text-xs flex items-center space-x-2 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-[0_10px_20px_rgba(6,182,212,0.35)] transition-all flex items-center justify-center space-x-1"
              >
                <span>Establish Session</span>
              </button>
            </form>

          </div>
        ) : (
          
          // ===================== AUTHENTICATED BOARD =====================
          <div className="flex-1 flex flex-col md:flex-row">
            
            {/* SUB-PANEL NAVIGATION */}
            <div className="md:w-60 bg-black/45 border-r border-white/5 flex flex-col justify-between shrink-0 p-4 space-y-4">
              <div className="space-y-2">
                <div className="px-3 py-2 text-[10px] font-sans font-bold text-slate-500 uppercase tracking-widest">Navigation</div>
                
                <button
                  onClick={() => setActiveTab("projects")}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-sans font-bold uppercase tracking-wider flex items-center space-x-2.5 transition-all cursor-pointer ${
                    activeTab === "projects"
                      ? "bg-white/5 text-white border border-white/10"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <FolderOpen className="w-4 h-4 text-cyan-400" />
                  <span>Projects database</span>
                </button>

                <button
                  onClick={() => setActiveTab("inbox")}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-sans font-bold uppercase tracking-wider flex items-center space-x-2.5 transition-all cursor-pointer ${
                    activeTab === "inbox"
                      ? "bg-white/5 text-white border border-white/10"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span className="flex-1 text-left">Visitor Inbox</span>
                  {inbox.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-400 text-[9px] font-bold">
                      {inbox.length}
                    </span>
                  )}
                </button>
              </div>

              {/* Session Status & End actions */}
              <div className="p-4 bg-black/40 border border-white/5 rounded-2xl space-y-2.5">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  <span className="text-[9px] text-slate-500 font-sans font-bold tracking-wider uppercase">Active Session</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full py-2 bg-black/45 hover:bg-rose-500/10 hover:border-rose-500/35 text-rose-400 border border-white/5 font-bold text-[10px] uppercase font-sans tracking-wide rounded-lg flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>End Session</span>
                </button>
              </div>
            </div>

            {/* TAB CORRESPONDENCE AREA */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[70vh]">
              
              {/* CRUD notification pop-alert */}
              {notif.type && (
                <div className={`p-4 rounded-xl border text-xs flex items-center space-x-2 mb-6 ${
                  notif.type === "success" 
                    ? "bg-emerald-950/20 border-emerald-950/35 text-emerald-400" 
                    : "bg-rose-950/20 border-rose-950/35 text-rose-450"
                }`}>
                  <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{notif.text}</span>
                </div>
              )}

              {/* TAB 1: MANAGE PROJECTS DATABASE (CRUD) */}
              {activeTab === "projects" && (
                <div className="space-y-12">
                  
                  {/* Row 1: INPUT FORM FOR CREATE / UPDATE */}
                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-[1px] bg-cyan-400/20" />
                    
                    <h3 className="text-md font-bold text-white mb-6 flex items-center space-x-2 pb-2 border-b border-white/5">
                      <Plus className="w-4 h-4 text-cyan-400" />
                      <span>{editingId ? "Update Project Parameters" : "Insert New Academic Portfolio element"}</span>
                      {editingId && (
                        <button 
                          onClick={clearForm}
                          className="ml-auto text-[10px] text-slate-400 hover:text-white uppercase font-sans font-bold border border-white/10 px-2 py-0.5 rounded-lg bg-black/45 cursor-pointer"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </h3>

                    <form onSubmit={handleSubmitProject} className="space-y-6">
                      
                      {/* Name & Dates */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Project Name *</label>
                          <input
                            type="text"
                            required
                            value={projName}
                            onChange={(e) => setProjName(e.target.value)}
                            placeholder="e.g. HealthGuard AI Portal"
                            className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-550 font-sans focus:ring-1 focus:ring-cyan-500/20 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Tech Stack * <span className="text-slate-550 font-normal font-sans">(Comma Separated)</span></label>
                          <input
                            type="text"
                            required
                            value={projTech}
                            onChange={(e) => setProjTech(e.target.value)}
                            placeholder="Java, Selenium, TestNG, MySQL"
                            className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-550 font-sans focus:ring-1 focus:ring-cyan-500/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Abstract Description *</label>
                        <textarea
                          required
                          rows={3}
                          value={projDesc}
                          onChange={(e) => setProjDesc(e.target.value)}
                          placeholder="Comprehensive review detailing technical milestones and implementation approach"
                          className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-550 font-sans focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                        />
                      </div>

                      {/* Key Capabilities / Features */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Functional Capabilities <span className="text-slate-550 font-normal font-sans">(One feature per line)</span></label>
                        <textarea
                          rows={3}
                          value={projFeats}
                          onChange={(e) => setProjFeats(e.target.value)}
                          placeholder="Buy/sell new textbooks&#10;Access newspapers catalog&#10;Detailed verification assertions"
                          className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-550 font-sans focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                        />
                      </div>

                      {/* Links and Image URLs */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">GitHub Link</label>
                          <input
                            type="url"
                            value={projGitHub}
                            onChange={(e) => setProjGitHub(e.target.value)}
                            placeholder="https://github.com/Rugved8893/repo"
                            className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-555 font-mono focus:ring-1 focus:ring-cyan-500/20 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Live Demonstration Link</label>
                          <input
                            type="url"
                            value={projLive}
                            onChange={(e) => setProjLive(e.target.value)}
                            placeholder="e.g. heroku or vercel link"
                            className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-555 font-mono focus:ring-1 focus:ring-cyan-500/20 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">Project Banner URL</label>
                          <input
                            type="text"
                            value={projImage}
                            onChange={(e) => setProjImage(e.target.value)}
                            placeholder="https://images.unsplash.com/photo-..."
                            className="w-full px-4 py-3 bg-black/45 border border-white/10 focus:border-cyan-500 rounded-xl text-white text-xs placeholder:text-slate-555 font-sans focus:ring-1 focus:ring-cyan-500/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Submit form */}
                      <button
                        type="submit"
                        className="px-5 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-sans font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-[0_10px_20px_rgba(6,182,212,0.3)] flex items-center space-x-1.5"
                      >
                        <Save className="w-4 h-4" />
                        <span>{editingId ? "Update Database Records" : "Insert Into Portfolio"}</span>
                      </button>

                    </form>
                  </div>

                  {/* Row 2: PROJECTS DIRECTORY & DELETE / EDIT CONTROLS */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-500 pb-2 border-b border-white/5">
                      Academic Database Entities ({projects.length})
                    </h4>

                    <div className="grid grid-cols-1 gap-4">
                      {projects.map((proj) => (
                        <div
                          key={proj.id}
                          className="p-5 bg-white/5 border border-white/10 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 backdrop-blur-sm hover:border-cyan-500/30 transition-colors"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/5 bg-black/40 shrink-0">
                              <img src={proj.imageUrl || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=100&q=80"} referrerPolicy="no-referrer" alt={proj.name} className="w-full h-full object-cover" />
                            </div>
                            
                            <div className="space-y-1">
                              <h4 className="text-sm font-bold text-slate-100">{proj.name}</h4>
                              <p className="text-[10px] text-slate-400 font-sans tracking-normal leading-relaxed line-clamp-1 truncate max-w-md">
                                {proj.description}
                              </p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {proj.techStack.map(t => (
                                  <span key={t} className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-black/40 text-slate-400 border border-white/5">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* ACTIONS */}
                          <div className="flex items-center space-x-1.5 mt-2 sm:mt-0">
                            <button
                              onClick={() => handleStartEdit(proj)}
                              className="p-2 bg-black/40 hover:bg-white/10 border border-white/5 text-cyan-400 hover:text-white transition-all rounded-lg cursor-pointer"
                              title="Edit Entry"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-2 bg-black/40 hover:bg-rose-500/15 border border-white/5 text-rose-450 hover:text-white transition-all rounded-lg cursor-pointer"
                              title="Delete Entity"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 2: VISITOR CONTACT INBOX */}
              {activeTab === "inbox" && (
                <div className="space-y-6">
                  
                  <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-6">
                    <h3 className="text-md font-bold text-white flex items-center space-x-2">
                      <Mail className="w-4.5 h-4.5 text-cyan-400" />
                      <span>Contact Submission Inbox</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      Reading dynamic data/messages.json logs
                    </span>
                  </div>

                  {inbox.length === 0 ? (
                    <div className="py-16 text-center space-y-3">
                      <Mail className="w-8 h-8 text-slate-600 mx-auto" />
                      <p className="text-xs text-slate-500 font-mono tracking-wider uppercase">Your inbox is currently empty</p>
                      <p className="text-xs text-slate-400 font-sans max-w-sm mx-auto">
                        Sent contact forms from other users will write directly into this log, complete with names, emails, and exact UTC dates.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {inbox.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-4 relative backdrop-blur-sm"
                        >
                          <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-500 flex items-center space-x-1">
                            <Calendar className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span>{new Date(msg.dateSent).toLocaleString()}</span>
                          </div>

                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-white flex items-center">
                              <span className="p-1 px-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-400 mr-2 uppercase font-bold">From</span>
                              <span>{msg.name}</span>
                            </h4>
                            <p className="text-xs font-mono text-cyan-300/80 pl-16">
                              {msg.email}
                            </p>
                          </div>

                          <p className="text-xs text-slate-350 leading-relaxed bg-[#05070a]/40 p-4 rounded-2xl border border-white/5 whitespace-pre-line pl-4 border-l-4 border-l-cyan-500">
                            {msg.message}
                          </p>

                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
