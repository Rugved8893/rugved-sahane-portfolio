import React, { useState, useEffect, useRef } from "react";
import { Terminal, Laptop, ArrowRight, Github, Linkedin, Mail, Shield, Award, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onScrollToContact: () => void;
  onScrollToProjects: () => void;
  onOpenAdmin: () => void;
}

export default function Hero({ onScrollToContact, onScrollToProjects, onOpenAdmin }: HeroProps) {
  const [typedText, setTypedText] = useState("");
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  
  const headline = "Aspiring Software Tester & Java Developer";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + headline.charAt(index));
      index++;
      if (index >= headline.length) {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // Track mouse for 3D parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMouseX(x);
      setMouseY(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animated background space particles using high-performance Canvas 2D HTML5 context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Initialize 80 particles
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      color: string;
      speedX: number;
      speedY: number;
      depth: number;
    }> = [];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.5,
        color: `rgba(${Math.random() > 0.5 ? "56, 189, 248" : "16, 185, 129"}, ${Math.random() * 0.4 + 0.2})`, // Cyan or Emerald
        speedX: Math.random() * 0.6 - 0.3,
        speedY: Math.random() * 0.6 - 0.3,
        depth: Math.random() * 1.5 + 0.5, // Parallax depth
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect particles with faint glowing lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Add mouse parallax response to coordinates
        const adjustedX = p1.x + mouseX * 25 * p1.depth;
        const adjustedY = p1.y + mouseY * 25 * p1.depth;

        ctx.fillStyle = p1.color;
        ctx.beginPath();
        ctx.arc(adjustedX, adjustedY, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        // Increment particle positions
        p1.x += p1.speedX;
        p1.y += p1.speedY;

        // Wrap boundaries
        if (p1.x < 0) p1.x = width;
        if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        if (p1.y > height) p1.y = 0;

        // Trace connections to near neighbors
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const adjX2 = p2.x + mouseX * 25 * p2.depth;
          const adjY2 = p2.y + mouseY * 25 * p2.depth;

          const dist = Math.hypot(adjustedX - adjX2, adjustedY - adjY2);
          if (dist < 100) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(adjustedX, adjustedY);
            ctx.lineTo(adjX2, adjY2);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen bg-transparent flex flex-col justify-center items-center overflow-hidden px-4 md:px-8 pt-32 select-none">
      {/* GLOW BACKGROUND BLURS */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* HTML5 CANVAS FOR FLOATING DUST/NEBULA */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 relative">
        
        {/* TEXT/INTRO PANEL */}
        <div className="text-left space-y-6 md:space-y-8 order-2 lg:order-1">
          {/* SECURE ADMIN BUTTON */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/15 border border-cyan-500/25 rounded-md text-[10px] text-cyan-400 font-bold uppercase tracking-[0.15em] backdrop-blur-md">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span>PORTFOLIO ACTIVE</span>
            <button 
              onClick={onOpenAdmin}
              className="ml-3 px-2 py-0.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-[9px] text-cyan-300 font-mono tracking-normal uppercase rounded transition-all cursor-pointer"
            >
              Admin Mode
            </button>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl md:text-6xl lg:text-7.5xl font-extrabold tracking-tighter leading-[0.9] text-white">
              RUGVED <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">SAHANE</span>
            </h1>
            
            {/* AUTOTYPING CONTAINER */}
            <div className="h-8 md:h-10 flex items-center">
              <p className="text-lg md:text-xl lg:text-2xl text-cyan-400 font-mono font-medium tracking-wide">
                <span>{typedText}</span>
                <span className="w-1.5 h-5 bg-cyan-400 inline-block ml-1 animate-pulse" />
              </p>
            </div>
          </div>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl font-sans">
            Building reliable, enterprise-grade software products through customized Java implementation, 
            disciplined software testing processes, and high-performance modern web stacks. Ready for immediate roles.
          </p>

          {/* METRIC BADGES - PDF INSPIRED */}
          <div className="grid grid-cols-3 gap-4 max-w-lg pt-2">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <p className="text-emerald-400 text-lg md:text-xl font-bold font-mono">8.38</p>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">CS CGPA</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <p className="text-cyan-400 text-lg md:text-xl font-bold font-mono">3+</p>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Academic Projs</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <p className="text-purple-400 text-lg md:text-xl font-bold font-mono">5+</p>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Certifications</p>
            </div>
          </div>

          {/* CTA CONTROLS */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onScrollToProjects}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-[0_10px_30px_rgba(6,182,212,0.4)] hover:scale-105 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onScrollToContact}
              className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <span>Contact Rugved</span>
              <Mail className="w-4 h-4 text-cyan-400" />
            </button>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center space-x-4 pt-4 text-slate-500">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-600">Connect:</span>
            <a 
              href="https://github.com/Rugved8893" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-white transition-colors p-2 bg-slate-900/50 rounded-lg hover:bg-slate-800 border border-slate-900"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://linkedin.com/in/rugved-s-sahane/" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-cyan-400 transition-colors p-2 bg-slate-900/50 rounded-lg hover:bg-slate-800 border border-slate-900"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <span className="text-xs text-slate-600 font-mono">Location: Mumbai, IN</span>
          </div>
        </div>

        {/* 3D INTERACTIVE LAPTOP & ROTATING ORBS SECTION */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center min-h-[300px] lg:min-h-[480px]">
          
          {/* ORBIT CHASSIS */}
          <div 
            className="absolute border border-slate-850/60 rounded-full pointer-events-none"
            style={{
              width: "360px",
              height: "360px",
              transform: `perspective(800px) rotateX(60deg) rotateY(${-mouseY * 10}deg) rotateZ(${mouseX * 15}deg)`,
              transition: "transform 0.1s ease-out"
            }}
          />
          <div 
            className="absolute border border-dashed border-cyan-500/20 rounded-full pointer-events-none"
            style={{
              width: "480px",
              height: "480px",
              transform: `perspective(800px) rotateX(70deg) rotateY(${mouseY * 15}deg) rotateZ(${-mouseX * 25}deg)`,
              transition: "transform 0.1s ease-out"
            }}
          />

          {/* INTERACTIVE 3D VECTOR LAPTOP */}
          <div 
            className="relative transform transition-all duration-300 pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-105"
            style={{
              transform: `perspective(1000px) rotateX(${22 - mouseY * 15}deg) rotateY(${mouseX * 25}deg) rotateZ(${-mouseX * 5}deg)`,
            }}
          >
            {/* Ambient Shadow */}
            <div className="absolute -bottom-8 left-12 right-12 h-6 bg-cyan-950/40 rounded-full blur-xl pointer-events-none" />

            {/* Laptop Base Screen Backlight Glow */}
            <div className="absolute -top-12 left-12 right-12 h-36 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative w-72 md:w-80 p-1">
              
              {/* LAPTOP SCREEN */}
              <div className="bg-slate-900 text-slate-200 border-4 border-slate-800 rounded-t-2xl shadow-2xl relative overflow-hidden aspect-[16/10] flex flex-col">
                {/* Camera Indicator */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-950 flex items-center justify-center">
                  <div className="w-0.5 h-0.5 bg-blue-500 rounded-full" />
                </div>

                {/* Simulated Screen Content */}
                <div className="p-3 bg-slate-950 flex-1 font-mono text-[9px] text-cyan-300 leading-tight space-y-2 overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-1 text-slate-500 text-[8px]">
                    <span className="flex items-center"><Terminal className="w-2.5 h-2.5 mr-1" /> terminal.sh</span>
                    <span>rugved_sahane</span>
                  </div>
                  <p className="text-emerald-400">~/rugved-portfolio/init.sh</p>
                  <p className="text-slate-500">// Mapping tech ecosystem...</p>
                  <div className="flex items-center space-x-1.5 text-cyan-400">
                    <span className="text-slate-500">&gt;</span>
                    <span className="text-slate-200">java --version</span>
                  </div>
                  <p className="text-slate-400">openjdk v21.0.2 LTS</p>
                  
                  <div className="flex items-center space-x-1.5 text-cyan-400">
                    <span className="text-slate-500">&gt;</span>
                    <span className="text-slate-200">npm dtest --env=selenium</span>
                  </div>
                  <p className="text-blue-400 font-semibold">[Selenium] 100% Tests Passed OK</p>

                  <div className="flex items-center space-x-1 bg-slate-900 p-1.5 rounded text-white border border-cyan-900/30">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full blink" />
                    <span className="text-[8px] text-slate-400">Server Running: http://localhost:3000</span>
                  </div>
                </div>

                {/* Matte finish reflection overlay */}
                <div className="absolute top-0 right-0 left-0 bottom-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
              </div>

              {/* LAPTOP KEYBOARD DECK (HYBRID CJS HINGE) */}
              <div 
                className="bg-slate-800 border-t border-slate-700 h-3 rounded-b-xl relative shadow-xl flex items-center justify-center p-0.5"
                style={{
                  transform: "rotateX(20deg) translateY(-2px)",
                  transformOrigin: "top center"
                }}
              >
                {/* Trackpad cut */}
                <div className="w-16 h-1.5 bg-slate-900/80 rounded-b-sm mx-auto" />
              </div>

              {/* LAPTOP BASE LIP (RESTING UNDERKEYBOARD) */}
              <div 
                className="bg-slate-850 h-2.5 rounded-b-3xl relative mx-2 shadow-2xl flex items-center justify-around"
                style={{
                  transform: "translateY(-4px)"
                }}
              >
                <div className="w-full h-[2px] bg-slate-900 bottom-0 absolute rounded-b-3xl" />
              </div>
            </div>
          </div>

          {/* SATELLITE ROTATING EDUCATION & SKILLS ORBITERS */}
          {/* ORBITER 1: JAVA */}
          <div 
            className="absolute w-12 h-12 rounded-full bg-slate-900/90 border border-amber-500/40 flex items-center justify-center shadow-lg hover:border-amber-400 cursor-help transition-all group pointer-events-auto"
            style={{
              top: "20%",
              left: "-10%",
              transform: `translate(${-mouseX * 20}px, ${-mouseY * 20}px)`
            }}
            title="Java Programming: Core & OOPs Expertise"
          >
            <div className="text-amber-400 font-mono text-[10px] font-bold">Java</div>
            <div className="absolute scale-0 group-hover:scale-100 bg-slate-950 text-slate-300 text-[9px] px-2 py-1 rounded border border-slate-800 bottom-14 whitespace-nowrap z-20 font-mono transition-transform">
              Java Standard Edition
            </div>
          </div>

          {/* ORBITER 2: SELENIUM */}
          <div 
            className="absolute w-14 h-14 rounded-full bg-slate-900/90 border border-emerald-500/40 flex items-center justify-center shadow-lg hover:border-emerald-400 cursor-help transition-all group pointer-events-auto"
            style={{
              bottom: "15%",
              left: "0%",
              transform: `translate(${mouseX * 20}px, ${mouseY * 20}px)`
            }}
            title="Selenium Automation testing Framework"
          >
            <div className="text-emerald-400 font-mono text-[9px] font-bold text-center leading-none">Test<br/>Auto</div>
            <div className="absolute scale-0 group-hover:scale-100 bg-slate-950 text-slate-300 text-[9px] px-2 py-1 rounded border border-slate-800 bottom-16 whitespace-nowrap z-20 font-mono transition-transform">
              Selenium & Testing
            </div>
          </div>

          {/* ORBITER 3: MYSQL */}
          <div 
            className="absolute w-12 h-12 rounded-full bg-slate-900/90 border border-blue-500/40 flex items-center justify-center shadow-lg hover:border-blue-400 cursor-help transition-all group pointer-events-auto"
            style={{
              top: "10%",
              right: "0%",
              transform: `translate(${mouseX * 25}px, ${-mouseY * 15}px)`
            }}
            title="Relational Databases"
          >
            <div className="text-blue-400 font-mono text-[9px] font-bold">MySQL</div>
            <div className="absolute scale-0 group-hover:scale-100 bg-slate-950 text-slate-300 text-[9px] px-2 py-1 rounded border border-slate-800 bottom-14 whitespace-nowrap z-20 font-mono transition-transform">
              Relational SQL DB
            </div>
          </div>

          {/* ORBITER 4: REACT */}
          <div 
            className="absolute w-12 h-12 rounded-full bg-slate-900/90 border border-cyan-500/40 flex items-center justify-center shadow-lg hover:border-cyan-400 cursor-help transition-all group pointer-events-auto"
            style={{
              bottom: "20%",
              right: "-5%",
              transform: `translate(${-mouseX * 25}px, ${mouseY * 25}px)`
            }}
            title="React Frontend UI Framework"
          >
            <div className="text-cyan-400 font-mono text-[9px] font-bold">React</div>
            <div className="absolute scale-0 group-hover:scale-100 bg-slate-950 text-slate-300 text-[9px] px-2 py-1 rounded border border-slate-800 bottom-14 whitespace-nowrap z-20 font-mono transition-transform">
              Web Interfaces & Apps
            </div>
          </div>
          
        </div>

      </div>

      {/* FOOTER TRANSITION HINT ARROW */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce cursor-pointer z-10" onClick={onScrollToProjects}>
        <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase mb-1">Scroll down</span>
        <ChevronDown className="w-5 h-5 text-cyan-400/80" />
      </div>

    </section>
  );
}
