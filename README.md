# FORGE — Industrial Exosuit Simulator

FORGE is an interactive browser-based concept experience for a human-operated industrial exosuit. The current direction is a playable industrial test bay rather than a static product viewer.

> Concept simulation only. It is not a validated engineering design, certified safety system, or build specification.

## Run locally

```bash
npm install
npm run dev
```

## Current interactive prototype — build 003

- Custom industrial test-bay environment with gantry structure, workshop stations, floor markings, workbench and movable loads.
- Human operator model integrated into the suit envelope.
- Responsive third-person movement using WASD and Shift boost.
- Operator egress and re-entry using X.
- Contextual pickup and drop interaction using E when near a load.
- Clickable load objects for direct pickup.
- Three right-arm payload concepts: manipulator, hydraulic breaker and core drill.
- On-screen field guide and minimal status HUD instead of a large settings panel.
- Keyboard and touchscreen controls.
- Portrait mobile orientation gate requesting landscape play.
- GPU-accelerated WebGL rendering with a low-power profile and restrained shadows.

## Controls

| Input | Action |
|---|---|
| WASD | Move |
| Shift | Boost |
| E | Pick up / release a nearby load |
| X | Exit / re-enter the exosuit |
| 1 / 2 / 3 | Select manipulator / breaker / drill |
| Mouse drag | Orbit camera |
| Scroll | Zoom |
| Touch controls | Mobile movement and actions |

## Tripo 3D asset pipeline

A first custom suit model was generated successfully in the connected Tripo account (HD v3.5). The account currently rejects model export due to its model-export entitlement, so the generated geometry has not yet been integrated. The procedural suit remains the runtime fallback until a GLB can be exported and tested.

## Performance strategy

The experience uses WebGL GPU acceleration for broad browser compatibility, a capped device-pixel ratio, restrained shadow quality, low-overhead geometry and a responsive HUD. WebGPU is not forced because browser/device support is not universal. Performance still needs real-device testing across low-end Android, iOS, tablets and desktop GPUs.

## Engineering boundaries

Movement, pickup/drop, and suit egress are interaction prototypes. Object handling is a simplified proximity-based interaction, not a validated robotic grasp or physics simulation. The suit's geometry and motion do not establish actuator sizing, load capacity, dynamic balance, structural safety, ergonomics, power/thermal limits, or safe human-machine interaction. Any physical design would require qualified engineering analysis and controlled testing.
