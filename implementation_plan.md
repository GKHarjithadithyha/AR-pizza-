# Pizza AR Placement App - Phased Implementation Plan

This implementation plan details the steps required to build a browser-based Augmented Reality (WebAR) placement application. The project allows users to visualize a 3D pizza model anchored to a real-world surface using their smartphone camera.

## User Review Required

> [!WARNING]
> Please review the discrepancy between the PRD and the Tech Stack/System Architecture documents:
> - The **PRD** mentions using `A-Frame` and `AR.js` for **marker-based detection**.
> - The **Tech Stack** and **System Architecture** documents dictate a pure **WebXR** approach with **Three.js** and **Vanilla JS**, without A-Frame or AR.js.
> 
> **Decision Made for this Plan**: I will follow the modern WebXR + Three.js + Vanilla JS approach as it is more robust, scalable, and clearly detailed in the Architecture and Tech Stack documents. For the MVP's "marker detection" proxy via WebXR, we will utilize the WebXR augmented reality session with basic hit-testing, which behaves functionally similarly to surface detection without needing an external marker like AR.js. If you strictly need an AR marker (like a Hiro marker), we will need to reconsider and use AR.js.

## Proposed Changes

We will construct the application using Vite as the bundler and Vanilla JS as the application language. The implementation is broken down into three logical phases.

---

### Phase 1: Project Setup & UI/UX Foundation

During this phase, we establish the core project repository, the development environment, and the 2D user interface based on the UI/UX Design System Document.

#### [NEW] package.json
Initialize a native Vite vanilla JS project, pulling in `three` as a dependency. Add dev scripts for Vite.

#### [NEW] vite.config.js
Configure Vite for HTTPS since WebXR requires a secure origin. We'll use `@vitejs/plugin-basic-ssl`.

#### [NEW] index.html
Create the DOM structure mapping the AR Interaction UI layer and navigation. Setting up the layout grid, UI card components, and floating adjustment toolbars.

#### [NEW] style.css
Implement the UI/UX design system including:
- Colors (Primary: Cream Beige, Accent: Deep Maroon/Warm Red)
- Typography (Inter/Playfair equivalents)
- Bottom floating toolbar for controls (Reset, Rotate, Scale)
- Button styling (`.primary-button`, `.secondary-button`).

---

### Phase 2: WebXR Core & Scene Rendering

During this phase, we will implement the 3D rendering pipeline and connect the device's WebXR capabilities. We'll set up lighting, the camera, and securely load the 3D asset dynamically.

#### [NEW] public/pizza.glb
Copy the `D:\gbl\pizza.glb` 3D model context to the `public/` directory so Vite can statically serve the WebXR asset at runtime.

#### [NEW] src/main.js
The primary entry point. Wires the UI button listeners (Start AR, Reset), boots the XR Session Manager, and handles the main application lifecycle logic.

#### [NEW] src/xr-session.js
XR Session Manager. Responsible for:
- Detecting device WebXR compatibility (`navigator.xr.isSessionSupported`)
- Requesting camera permissions
- Initializing `navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['hit-test'] })`

#### [NEW] src/scene.js
Scene Manager. Responsible for Setting up the `THREE.Scene`, `THREE.PerspectiveCamera`, simple ambient, and directional lighting.

#### [NEW] src/renderer.js
Renderer engine. Initializes `THREE.WebGLRenderer` configured with `alpha: true` and `xr.enabled = true`, running the responsive `setAnimationLoop` to continuously draw the scene at 60 FPS.

#### [NEW] src/loader.js
Model Loader. Uses `THREE.GLTFLoader` to asynchronously load `pizza.glb` safely. Once loaded, it configures materials and retains the parsed mesh for future placement without injecting it into the scene prematurely.

---

### Phase 3: Spatial Placement & Interaction Logic

The final phase introduces hit-testing to bridge the digital and physical worlds. The app will lock the pizza onto real-world flat surfaces and remain anchored.

#### [NEW] src/placement.js
Placement Controller. Handles WebXR hit testing against real-world spaces:
- Generates a hit-test source during the current frame rendering loop.
- Renders a floating "reticle" (indicator dot/ring) where the user is looking.
- Instantiates the loaded 3D pizza model precisely onto the real-world collision anchor when the user triggers the placement UI via physical touch/tap.
- Responds to the "Reset / Reposition" UI commands seamlessly.

## Open Questions

> [!IMPORTANT]
> 1. **WebXR vs AR.js Marker**: Do you confirm we should proceed with WebXR (which utilizes markerless Hit Testing) rather than traditional AR.js marker tracking?
> 2. **Pizza Model Scale**: How big in real-world meters should the pizza model roughly appear initially when placed? (e.g., 0.3 meters or 30cm).
> 3. **Hosting Platform**: The document mentions Vercel. Would you like me to add Vercel deployment configurations (`vercel.json`), or will we simply assume a standard push-to-deploy workflow?

## Verification Plan

### Automated Tests
- Running `npm run build` to verify Vite bundle compilation and structure without dependency errors.

### Manual Verification
1. Launch `npm run dev --host`.
2. Connect a mobile device (ideally Android Chrome given WebXR support) to the local IP address over HTTPS.
3. Verify that the UI renders successfully according strictly to the premium editorial restaurant-style aesthetic guidelines.
4. Activate the AR session and ensure device camera feed opens seamlessly.
5. Point the mobile camera to the floor/table, ensure reticle (hit test indicator) connects to the surfaces.
6. Tap to spawn `pizza.glb` and verify framerate fidelity (≈ 60 FPS).
7. Verify spatial tracking remains anchored when panning the device.
