# FORGE — Industrial Exosuit Simulator

An interactive, browser-based concept simulator for a heavy-duty construction exosuit. FORGE explores the form, movement, modular tooling, and assembly logic of a powered industrial suit.

> **Concept simulation only.** This project is a visual and interaction prototype, not a validated engineering design, certified safety system, or build specification.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Current prototype

- Procedural low-poly industrial exosuit rendered with Three.js via React Three Fiber.
- Orbit, pan, and zoom inspection.
- Idle and walking motion states.
- Exterior, internal-layout, and exploded inspection views.
- Modular right-arm tool heads: gripper, breaker, and drill concept.
- Assembly progress control and construction-site environment.
- Lightweight geometry-first assets; no large model downloads required.

## Controls

- Drag: orbit
- Scroll: zoom
- Right-drag: pan
- Use the control panel to switch motion, inspection view, tool module, and assembly progress.

## Engineering boundaries

The model uses simplified geometry and illustrative joint motion. It does not simulate load paths, actuator sizing, structural fatigue, power systems, thermal limits, human factors, fall protection, or safe human-machine interaction. Those require qualified engineering analysis and physical testing.
