import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

// Initial seed projects derived from Rugved Sahane's portfolio PDF
const seedProjects = [
  {
    id: "1",
    name: "BookBridge",
    description: "A comprehensive digital book marketplace empowering users to trade, rent, and borrow literature. It features secure transactions, search capabilities, and local reading integration, making reading affordable and accessible to academic communities.",
    features: [
      "Buy and sell new and used textbooks or leisure books",
      "Rent academic books with flexible durations",
      "Access newspapers and digitize catalogs",
      "Robust community reviews and exchange recommendation engine"
    ],
    techStack: ["React.js", "Node.js", "MySQL", "Tailwind CSS", "REST API"],
    githubLink: "https://github.com/Rugved8893/BookBridge",
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2025-11-12"
  },
  {
    id: "2",
    name: "AgriGuard AI",
    description: "An AI-powered agricultural workspace and intelligence platform built to protect crop yields and assist regional farmers in Maharashtra. Includes visual analysis, resource linkages, and specialized government schemes retrieval.",
    features: [
      "AI Crop image analysis for immediate pest & plant disease classification",
      "Farming guidance, weather tracking, and customized harvesting recommendations",
      "Government schematics and regional subsidy search integration",
      "NGO and community connectivity for localized agricultural assistance"
    ],
    techStack: ["React.js", "Node.js", "AI Models", "Database Management", "Express.js"],
    githubLink: "https://github.com/Rugved8893/AgriGuard-AI",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2026-02-20"
  },
  {
    id: "3",
    name: "Emotion Detection System",
    description: "An intelligent recognition framework that utilizes computer vision and voice profiling to analyze user sentiments across live feeds. Programmed to process rich metadata, helping developers build responsive software interfaces.",
    features: [
      "Real-time expression detection using camera images and video feeds",
      "Audio frequency analysis for tone and emotional state identification",
      "Natural language sentiment classification of typed text input",
      "Comprehensive visualizations mapping emotional trajectories"
    ],
    techStack: ["Python", "Machine Learning", "AI Models", "Flask", "React.js"],
    githubLink: "https://github.com/Rugved8893/Emotion-Detection-System",
    imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=80",
    dateCreated: "2026-04-15"
  }
];

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

// Ensure local persistence directories and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}
if (!fs.existsSync(PROJECTS_FILE)) {
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(seedProjects, null, 2));
}
if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2));
}

// Read database helper
function readProjects() {
  try {
    const data = fs.readFileSync(PROJECTS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return seedProjects;
  }
}

// Write database helper
function writeProjects(projects: any) {
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
}

function readMessages() {
  try {
    const data = fs.readFileSync(MESSAGES_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeMessages(messages: any) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

  // Log requests for reliability
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // REST API Endpoints
  
  // Login admin endpoint
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    // Hardcoded credentials for Demo/Recruiter testing
    if (username === "admin" && password === "admin123") {
      return res.json({ success: true, token: "rugved-secure-sess-99120" });
    }
    return res.status(401).json({ success: false, error: "Invalid username or password" });
  });

  // GET all projects
  app.get("/api/projects", (req, res) => {
    const projects = readProjects();
    res.json(projects);
  });

  // POST create project (CRUD - Create)
  app.post("/api/projects", (req, res) => {
    const { name, description, features, techStack, githubLink, liveLink, imageUrl } = req.body;
    
    if (!name || !description) {
      return res.status(400).json({ error: "Name and description are required" });
    }

    const projects = readProjects();
    const newProject = {
      id: String(Date.now()),
      name,
      description,
      features: Array.isArray(features) ? features : [features],
      techStack: Array.isArray(techStack) ? techStack : String(techStack).split(",").map(t => t.trim()),
      githubLink: githubLink || "https://github.com/Rugved8893",
      liveLink: liveLink || "",
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      dateCreated: new Date().toISOString().split("T")[0]
    };

    projects.push(newProject);
    writeProjects(projects);

    res.status(201).json(newProject);
  });

  // PUT update project (CRUD - Update)
  app.put("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const { name, description, features, techStack, githubLink, liveLink, imageUrl } = req.body;

    const projects = readProjects();
    const idx = projects.findIndex((p: any) => p.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: "Project not found" });
    }

    projects[idx] = {
      ...projects[idx],
      name: name !== undefined ? name : projects[idx].name,
      description: description !== undefined ? description : projects[idx].description,
      features: features !== undefined ? (Array.isArray(features) ? features : [features]) : projects[idx].features,
      techStack: techStack !== undefined ? (Array.isArray(techStack) ? techStack : String(techStack).split(",").map(t => t.trim())) : projects[idx].techStack,
      githubLink: githubLink !== undefined ? githubLink : projects[idx].githubLink,
      liveLink: liveLink !== undefined ? liveLink : projects[idx].liveLink,
      imageUrl: imageUrl !== undefined ? imageUrl : projects[idx].imageUrl
    };

    writeProjects(projects);
    res.json(projects[idx]);
  });

  // DELETE project (CRUD - Delete)
  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const projects = readProjects();
    const filtered = projects.filter((p: any) => p.id !== id);

    if (projects.length === filtered.length) {
      return res.status(404).json({ error: "Project not found" });
    }

    writeProjects(filtered);
    res.json({ success: true, message: "Project deleted successfully" });
  });

  // POST contact form
  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const messages = readMessages();
    const newMessage = {
      id: String(Date.now()),
      name,
      email,
      message,
      dateSent: new Date().toISOString()
    };

    messages.push(newMessage);
    writeMessages(messages);

    res.json({ success: true, message: "Thank you, Rugved will get back to you shortly!" });
  });

  // GET contact messages (Admin views messages)
  app.get("/api/contact/messages", (req, res) => {
    // Simple mock authorization / auth token header check for security
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.includes("rugved-secure-sess-99120")) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const messages = readMessages();
    res.json(messages);
  });

  // Serve static files and route SPA
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Portfolio running on http://0.0.0.0:${PORT}`);
    console.log(`[Database] File Database initialized locally, ready in production & development`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
