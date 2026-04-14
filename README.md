# Pizza AR MVP

Phase 3 implementation adds spatial placement and interaction using WebXR hit-testing.

## Features

- Surface hit-test reticle in AR session
- Reposition mode toggle to gate tap-to-place
- Tap-to-place pizza model (`public/pizza.glb`)
- Place Now button for deterministic placement while Reposition mode is on
- Reset placement while staying in AR
- Gesture interaction on placed pizza
  - Drag: rotate
  - Pinch: scale
- Optional anchor usage when supported by browser
- Lightweight debug HUD for FPS, hit-test status, and anchor state

## Requirements

- HTTPS context
- WebXR-capable mobile browser (recommended: Android Chrome)

## Quick Start

```bash
npm install
npm run dev
```

Then open the dev URL from your mobile device on the same network. If needed, run Vite with host enabled:

```bash
npm run dev -- --host
```

## Build Check

```bash
npm run build
```

## Validation Checklist (Phase 3)

1. Start AR session.
2. Move device until reticle appears on a surface.
3. Turn on Reposition Mode if needed, then tap once to place pizza.
4. Optionally use Place Now instead of tapping for deterministic placement.
5. Move around and confirm placement remains stable.
6. Drag on model to rotate.
7. Pinch to scale.
8. Press Reset Placement and place again.
9. Exit AR and confirm UI resets.
