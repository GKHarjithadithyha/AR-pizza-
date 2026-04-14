
# 🍕 Pizza AR Placement App — Tech Stack Documentation

## 1. Overview

This project is a browser-based Augmented Reality (WebAR) placement application that enables users to visualize a 3D pizza model anchored to a real-world surface using smartphone camera input.

The application leverages modern WebXR-based spatial rendering architecture using a lightweight frontend stack optimized for mobile browsers.

---

## 2. Tech Stack Summary

| Layer | Technology | Role |
|------|------------|------|
Build Tool | Vite | Fast dev server + bundler |
Language | Vanilla JavaScript | Core logic implementation |
3D Engine | Three.js | Scene rendering |
XR Interface | WebXR | Camera-space tracking |
Asset Loader | GLTFLoader | Loads `.glb` model |
3D Model | pizza.glb | AR visual object |
Hosting | Vercel | Production deployment |

---

## 3. Architecture Overview

System pipeline:

Camera Feed  
↓  
WebXR Session Initialization  
↓  
Surface / Marker Detection  
↓  
Three.js Scene Creation  
↓  
GLTFLoader loads pizza.glb  
↓  
Anchor Placement  
↓  
Real-time Tracking Updates  

---

## 4. Build Tool: Vite

### Purpose

Vite provides:

- ultra-fast development server
- ES module support
- instant hot reload
- optimized production bundling

### Why Vite was selected

Compared to traditional bundlers:

| Tool | Cold Start Speed | Config Complexity |
|------|-----------------|------------------|
Webpack | Slow | High |
Parcel | Medium | Low |
Vite | Very fast ⚡ | Very low |

Best suited for:

- modern WebXR projects
- Three.js workflows
- rapid prototyping

---

## 5. Language: Vanilla JavaScript

### Purpose

Handles:

- scene setup
- camera initialization
- event listeners
- object placement logic
- XR session lifecycle

### Why Vanilla JS instead of frameworks

Chosen because:

| Option | Reason not used |
|-------|----------------|
React | unnecessary abstraction |
Vue | extra bundle size |
Angular | too heavy |

Vanilla JS ensures:

- faster load time
- clean XR integration
- lower debugging complexity

---

## 6. Rendering Engine: Three.js

### Purpose

Three.js manages:

- scene graph
- camera objects
- lighting
- mesh rendering
- model placement
- animation pipeline

Core responsibilities:

| Component | Role |
|----------|------|
Scene | holds 3D objects |
Camera | represents device view |
Renderer | draws frames |
Mesh | represents pizza model |

---

## 7. XR Runtime: WebXR

### Purpose

WebXR provides:

- real-world coordinate tracking
- camera pose estimation
- device motion updates
- anchor positioning
- environment mapping interface

Without WebXR:

AR placement inside browser is impossible.

---

## 8. Asset Loader: GLTFLoader

### Purpose

GLTFLoader loads optimized 3D assets:

pizza.glb

Responsibilities:

- parse binary geometry
- apply textures
- build mesh structure
- inject into Three.js scene

---

## 9. 3D Model Format: GLB

Chosen format:

pizza.glb

Advantages:

| Feature | Benefit |
|--------|---------|
Binary format | smaller size |
Texture embedded | fewer requests |
Fast loading | mobile friendly |
WebXR compatible | native support |

Preferred over:

OBJ  
FBX  
DAE  

for web-based AR delivery.

---

## 10. Hosting Platform: Vercel

### Purpose

Vercel provides:

- instant deployment
- global CDN delivery
- HTTPS support (required for WebXR)
- auto build pipeline
- preview deployments

### Why HTTPS matters

WebXR requires:

secure origin environment

Meaning:

https:// required

Vercel solves this automatically.

---

## 11. Folder Structure

Recommended production-ready layout:

pizza-ar-project
│
├── public/
│   └── pizza.glb
│
├── src/
│   ├── main.js
│   ├── xr-session.js
│   ├── scene.js
│   ├── loader.js
│   └── placement.js
│
├── index.html
├── package.json
└── vite.config.js

---

## 12. Rendering Pipeline Flow

Execution sequence:

Initialize renderer  
↓  
Start WebXR session  
↓  
Create scene  
↓  
Create camera  
↓  
Load pizza.glb  
↓  
Detect placement surface  
↓  
Insert mesh  
↓  
Track pose continuously  

---

## 13. Performance Strategy

Mobile AR optimization techniques used:

| Strategy | Benefit |
|---------|---------|
Use GLB instead of FBX | smaller payload |
Keep model <5MB | fast load |
Avoid dynamic shadows (MVP) | faster rendering |
Limit lights | stable FPS |
Use Vite bundling | reduced JS size |

---

## 14. Deployment Pipeline

Production workflow:

Local Development  
↓  
Vite Build  
↓  
Push to GitHub  
↓  
Auto-deploy via Vercel  
↓  
HTTPS WebXR enabled  

---

## 15. Upgrade Path (Future Stack Evolution)

Phase-2 improvements:

| Feature | Technology |
|--------|------------|
Markerless placement | WebXR Hit Test API |
Lighting estimation | Environment probes |
Occlusion | Depth API |
Gesture scaling | Touch event mapping |
Multi-object scenes | Scene graph manager |

---

## 16. Why This Stack Is Industry-Aligned

This stack mirrors lightweight spatial-commerce prototype architectures used in:

- AR e-commerce previews
- furniture placement apps
- construction visualization tools
- interior layout assistants

It also forms a direct stepping stone toward larger spatial visualization SaaS platforms.
