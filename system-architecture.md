
# 🍕 Pizza AR Placement App — System Architecture Document (SAD)

## 1. Purpose of This Document

This document defines the system-level architecture of the Pizza AR Placement Application, including:

- component structure
- rendering pipeline
- runtime interaction flow
- deployment topology
- scalability path toward markerless AR placement systems

The architecture supports a browser-based WebXR AR placement workflow using a lightweight frontend stack.

---

## 2. System Overview

The system enables users to:

1. open camera inside browser
2. detect real-world placement surface
3. render pizza.glb
4. anchor object spatially
5. maintain pose stability during movement

Architecture type:

Client-side WebXR Rendering Architecture

No backend required for MVP.

---

## 3. Architecture Style

| Layer | Type |
|------|------|
Presentation | Browser UI |
XR Runtime | Device-level tracking |
Rendering Engine | Scene graph renderer |
Asset Pipeline | GLB loader |
Deployment Layer | CDN-hosted static app |

Pattern used:

Event-driven spatial rendering pipeline

---

## 4. High-Level Architecture Diagram (Conceptual Flow)

User Device Camera  
↓  
WebXR Session Manager  
↓  
Surface Detection / Pose Tracking  
↓  
Three.js Scene Graph  
↓  
GLTFLoader loads pizza.glb  
↓  
Anchor Placement Engine  
↓  
Real-time Frame Updates (60 FPS loop)

---

## 5. Technology Stack Integration

Core runtime stack:

| Component | Role |
|-----------|------|
Build Tool | Vite |
Rendering Engine | Three.js |
XR Runtime | WebXR |
Asset Loader | GLTFLoader |
3D Model | pizza.glb |
Deployment | Vercel |

---

## 6. Logical Component Architecture

System modules:

Application Layer
│
├── XR Session Manager
├── Scene Manager
├── Model Loader
├── Placement Controller
└── Render Loop Engine

Each module has a defined responsibility boundary.

---

## 7. Component-Level Architecture

### 7.1 XR Session Manager

Responsibilities:

- start WebXR session
- detect device compatibility
- request permissions
- manage camera pose updates

Interfaces with:

navigator.xr

Output:

XRFrame updates

---

### 7.2 Scene Manager

Controls:

- Three.js Scene
- Perspective Camera
- Lighting Setup
- Renderer Initialization

Maintains:

world coordinate system

---

### 7.3 Model Loader

Uses:

GLTFLoader

Responsibilities:

- load pizza.glb
- parse geometry
- apply materials
- attach mesh to scene

Optimization:

binary GLB format reduces network load

---

### 7.4 Placement Controller

Handles:

- hit-test detection
- surface alignment
- anchor positioning
- pose synchronization

Ensures:

object stability during camera movement

---

### 7.5 Render Loop Engine

Runs:

requestAnimationFrame()

Responsibilities:

- update camera pose
- update object transform
- render next frame

Target performance:

60 FPS mobile rendering

---

## 8. Data Flow Architecture

Runtime execution flow:

User opens app  
↓  
Camera permission requested  
↓  
WebXR session starts  
↓  
Reference space created  
↓  
Hit-test source initialized  
↓  
pizza.glb loaded  
↓  
Surface detected  
↓  
Anchor created  
↓  
Object rendered  
↓  
Frame tracking loop updates continuously

---

## 9. Rendering Pipeline Architecture

Rendering lifecycle:

Initialize Renderer  
↓  
Create Scene  
↓  
Create Camera  
↓  
Start XR Session  
↓  
Load Model  
↓  
Detect Placement Surface  
↓  
Attach Anchor  
↓  
Render Frames Continuously

---

## 10. Deployment Architecture

Deployment topology:

Developer Machine  
↓  
GitHub Repository  
↓  
Vercel Build Pipeline  
↓  
Global CDN Distribution  
↓  
Secure HTTPS WebXR Runtime  
↓  
User Mobile Browser

Why CDN deployment matters:

- reduces latency
- improves asset loading speed
- ensures HTTPS compliance

---

## 11. Runtime Environment Requirements

Minimum supported environment:

| Requirement | Value |
|------------|-------|
Browser | Chrome Android |
Protocol | HTTPS |
GPU | WebGL-compatible |
Sensors | Gyroscope + camera |

Optional improvements:

LiDAR-supported devices improve tracking accuracy

---

## 12. Security Architecture

Security handled via:

- browser permission sandbox
- secure HTTPS origin
- local-only camera access

Important rule:

camera data never leaves device

No backend storage required.

---

## 13. Performance Architecture Strategy ⚡

Optimizations used:

| Strategy | Benefit |
|---------|---------|
GLB model format | smaller payload |
Single object rendering | reduced GPU load |
Minimal lighting | stable frame rate |
Vite bundling | faster JS delivery |

Target metrics:

- < 2s model load time
- ≈ 60 FPS render loop

---

## 14. Scalability Architecture Roadmap 🚀

Future architecture evolution:

### Phase 2

Replace:

marker placement

with:

WebXR Hit-Test API surface placement

---

### Phase 3

Add:

- multi-object scene graph manager
- gesture controller
- lighting estimation
- shadow rendering

---

### Phase 4

Upgrade toward:

- furniture placement engine
- construction visualization system
- interior layout assistant

---

## 15. Folder-Level Architecture Mapping

Recommended mapping:

src/
│
├── main.js
├── xr-session.js
├── scene.js
├── loader.js
├── placement.js
└── renderer.js

Responsibility separation:

| File | Role |
|------|------|
main.js | entry point |
xr-session.js | XR lifecycle |
scene.js | scene initialization |
loader.js | GLB loader |
placement.js | hit-test logic |
renderer.js | frame loop |

---

## 16. Architectural Strengths

This architecture is:

- lightweight
- mobile optimized
- WebXR-native
- scalable to markerless AR
- aligned with spatial-commerce pipelines
