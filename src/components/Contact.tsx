import React, { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, AlertTriangle, MessageSquare, Loader2 } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; text: string }>({
    type: null,
    text: ""
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please key in all required parameters to establish sync." });
      return;
    }

    try {
      setLoading(true);
      setStatus({ type: null, text: "" });

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });

      if (!res.ok) {
        throw new Error("Could not send contact request");
      }

      const data = await res.json();
      
      setStatus({
        type: "success",
        text: data.message || "Message delivered successfully directly to database!"
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        text: "Database offline. Check package.json scripts and restart server."
      });
    } finally {
      setLoading(false);
    }
  };

  const contactMatrix = [
    {
      label: "Official Email Channel",
      value: "rugvedsahane189@gmail.com",
      link: "mailto:rugvedsahane189@gmail.com",
      icon: <Mail className="w-5 h-5 text-cyan-400" />
    },
    {
      label: "Direct Dial Carrier",
      value: "+91 9322129573",
      link: "tel:9322129573",
      icon: <Phone className="w-5 h-5 text-emerald-400" />
    },
    {
      label: "Postal Coordination",
      value: "Mumbai, Maharashtra, India",
      icon: <MapPin className="w-5 h-5 text-purple-400" />
    }
  ];

  return (
    <section id="contact" className="py-24 relative bg-transparent border-t border-white/5 overflow-hidden relative z-10">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-cyan-400 text-[10px] font-sans font-bold uppercase tracking-[0.15em] bg-cyan-500/15 px-3 py-1.5 rounded-md border border-cyan-500/25 mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Establishing Link</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Contact Rugved Sahane
          </h2>
          <p className="text-slate-400 mt-2 text-sm max-w-xl mx-auto">
            Ready to collaborate. Submit messages below which write directly to the local JSON Database logs!
          </p>
        </div>

        {/* Main Side by Side grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* LEFT: INFO CARD AND VERIFICATIONS */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Reach Out Instantly
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  Whether you are hiring an intern, looking for Java development, or Selenium quality assessment, I am prepared to begin.
                </p>
              </div>

              {/* Matrix list */}
              <div className="space-y-4">
                {contactMatrix.map((matrix, i) => (
                  <div key={i} className="flex items-start space-x-4 p-4 bg-black/40 border border-white/5 rounded-2xl">
                    <div className="p-2.5 bg-black/45 border border-white/5 rounded-xl">
                      {matrix.icon}
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono uppercase tracking-widest leading-none mb-1">
                        {matrix.label}
                      </span>
                      {matrix.link ? (
                        <a href={matrix.link} className="text-sm font-semibold text-slate-205 hover:text-cyan-400 font-mono">
                          {matrix.value}
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-slate-205 font-sans">
                          {matrix.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technical handles code-style */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-widest leading-none">
                  Professional Handles
                </h4>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://github.com/Rugved8893"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white transition-all text-xs flex items-center space-x-2 font-mono hover:border-cyan-500/30"
                  >
                    <Github className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Rugved8893</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/rugved-s-sahane/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-cyan-400 transition-all text-xs flex items-center space-x-2 font-mono hover:border-cyan-500/30"
                  >
                    <Linkedin className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>rugved-s-sahane</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: DYNAMIC FORM CONTAINER */}
          <div className="lg:col-span-7">
            <form onSubmit={handleFormSubmit} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-[1px] bg-gradient-to-l from-cyan-400 to-transparent" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] text-slate-400 font-sans font-bold uppercase tracking-widest">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-500 font-sans"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] text-slate-400 font-sans font-bold uppercase tracking-widest">
                    Your Email Channel *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-500 font-sans"
                  />
                </div>

              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] text-slate-400 font-sans font-bold uppercase tracking-widest">
                  Detailed Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your tech requirements, internship programs, or project ideas..."
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-500 font-sans resize-none"
                />
              </div>

              {/* Error or Success notification status */}
              {status.type && (
                <div className={`p-4 rounded-xl border text-xs flex items-center space-x-2.5 ${
                  status.type === "success" 
                    ? "bg-emerald-950/20 border-emerald-950/35 text-emerald-400" 
                    : "bg-rose-950/20 border-rose-950/35 text-rose-400"
                }`}>
                  {status.type === "success" ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                  <span className="font-sans leading-none">{status.text}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-[0_10px_30px_rgba(6,182,212,0.4)] hover:scale-105 disabled:opacity-50 transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="font-sans uppercase text-xs">Sending Coordinates...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Secure Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
