# Rugved Sahane - Full-Stack 3D Portfolio Website

A premium, immersive, industry-level portfolio website built to satisfy full-stack academic requirements with visual graphics, animation, and responsive layouts. Designed with soft slate grays, neon cyan accents, and interactive physics.

## 🚀 Key Architectural Strengths

- **High Fidelity Graphics & Physics**: Features an interactive 2.5D Canvas-based particle web coordinate system responding to user cursor movements, coupled with an interactive custom vector-wireframe 3D Laptop showing rotating orbiter modules (Java, Selenium, MySQL, React).
- **React 19 + Express Full-Stack Coordination**: Transparent routing utilizing Vite SPA fallback alongside Node.js database serving endpoint systems.
- **Dual-Engine Persistence**: Local file-system JSON database storage simulating MongoDB collections. Configured for zero-dependency local runs while retaining production compatibility for Cloud Atlas databases using mongoose connectors.
- **Rigorous Admin Dashboard (CRUD)**: Recruiter sandbox panel allowing visual creation, updating, and parsing of projects, plus an integrated visitor message viewer with secure authorization.

---

## 🛠️ Tech Stack Specification

| Compartment | Technologies Used |
| :--- | :--- |
| **Frontend UI** | React.js (v19) + Vite, Tailwind CSS, Lucide Icons, Custom Core Animations |
| **Backend Services** | Node.js + Express.js, Body-Parsers, File Services |
| **Asset Pipeline** | High-Contrast Unsplash Embeds, SVG-to-Canvas Mesh wireframes |
| **Development Tools** | TypeScript (Strict mode), ESBuild Bundler, TSX Script Executors |

---

## 🗄️ Database Schemas (MongoDB Document Layout)

The database layers are modeled adhering strictly to custom Schema guidelines:

### 1. `Project` Collection Document
```json
{
  "_id": "67041a99812cc129ffb19a12",
  "name": "BookBridge",
  "description": "A comprehensive digital book marketplace empowering users to trade, rent, and borrow literature.",
  "features": [
    "Buy and sell new and used textbooks or leisure books",
    "Rent academic books with flexible durations",
    "Access newspapers and digitize catalogs"
  ],
  "techStack": ["React.js", "Node.js", "MySQL", "Tailwind CSS", "REST API"],
  "githubLink": "https://github.com/Rugved8893/BookBridge",
  "liveLink": "https://bookbridge-portal.example.com",
  "imageUrl": "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  "dateCreated": "2025-11-12"
}
```

### 2. `ContactMessage` Collection Document
```json
{
  "_id": "67041be0812cc129ffb19a15",
  "name": "John Doe (Technical Recruiter)",
  "email": "johndoe@agency.com",
  "message": "Hello Rugved, we viewed your BookBridge and AgriGuard projects. We are interested in scheduling an interview for our Java Dev Automation internship program.",
  "dateSent": "2026-06-08T14:15:00.000Z"
}
```

---

## 📟 API Documentation (REST endpoints Reference)

### 1. Public Project Operations
- **`GET /api/projects`**
  - **Purpose**: Download and list all portfolio entity projects.
  - **Success payload** (`200 OK`): List of available Project units.

- **`POST /api/contact`**
  - **Purpose**: Allow visitors to submit emails/messages directly to database store.
  - **Payload Requirement**:
    ```json
    { "name": "string", "email": "string", "message": "string" }
    ```
  - **Success response** (`200 OK`): `{"success": true, "message": "..."}`

### 2. Admin Protected Operations (CRUD)
- **`POST /api/auth/login`**
  - **Purpose**: Authenticate administrators for database writing syncs.
  - **Access Key**: Username: `admin` | Password: `admin123`
  - **Success Response**: `{"success": true, "token": "rugved-secure-sess-..."}`

- **`POST /api/projects`**
  - **Purpose**: Create a project document.
  - **Header Required**: `Content-Type: application/json`
  - **Response** (`210 Created`): Configured unique ID and project body.

- **`PUT /api/projects/:id`**
  - **Purpose**: Perform updates to specific database project targets.
  - **Headers**: Same as above.

- **`DELETE /api/projects/:id`**
  - **Purpose**: Purge specialized document item.

- **`GET /api/contact/messages`**
  - **Purpose**: Let verified recruiters read all incoming visitor questions.
  - **Required Header**: `Authorization: Bearer <rugved-secure-token>`

---

## 💻 Local Installation & Running Guide

Ensure Node.js (v18+) is installed on your local computer.

1. **Extract and Init Project**:
   ```bash
   npm install
   ```

2. **Trigger Full-Stack Development Engine**:
   ```bash
   npm run dev
   ```
   Runs Vite + Express concurrently on port `3000`. Open `http://localhost:3000` to interact.

3. **Production Static Build & CJS Server Bundles**:
   ```bash
   npm run build
   ```
   Compiles static client directories to `/dist` and uses high-performance ESBuild to compile `server.ts` into a lightweight, isolated server bundle at `/dist/server.cjs`.

4. **Production Run**:
   ```bash
   npm run start
   ```

---

## ☁️ Deployment Instructions (Vercel-Ready & Container Systems)

### Vercel Serverless Configuration
To host on Vercel with serverless capabilities:
1. Create a `vercel.json` routing configuration inside of the root folder:
```json
{
  "version": 2,
  "builds": [
    { "src": "server.ts", "use": "@vercel/node" },
    { "src": "package.json", "use": "@vercel/static-build", "config": { "distDir": "dist" } }
  ],
  "routes": [
    { "src": "/api/(.*)", "dest": "server.ts" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
```
2. Download Vercel Toolbelt or link through GitHub Integration to instantly build.

### Traditional Cloud Run / VPS Porting
Because our production build compiles the server as a unified `.cjs` module containing static express asset serving matching Vercel/Render requirements:
1. Set the single standard start script: `node dist/server.cjs`.
2. Map standard internal port `3000`.
