# FORGE — mechanical and experience concept

These notes define the design direction for the browser prototype. They are not engineering specifications.

## Product intent

FORGE is a human-operated, heavy-duty construction exosuit inside an interactive industrial test facility. It should feel like a playable mechanical system, not a product configurator or a generic robot viewer.

## Visual identity

- Heavy industrial silhouette with a recognisable human scale.
- Exposed structural frame and load path, articulated joints and visible actuator concepts.
- Layered serviceable armour, compact head protection, reinforced boots and back-mounted power unit.
- Graphite and dark steel structure, mineral/off-white armour, safety-orange service markings, restrained mint status lighting.
- Designed wear, serial plates, fasteners, cable routing and industrial material variation.
- Distinctive original FORGE visual language; references inform principles, not copied assets or exact designs.

## Experience principles

1. The 3D viewport is the product. Controls should be contextual overlays, not a dominant right-side settings panel.
2. The user moves around the test bay with responsive third-person controls.
3. The user can exit and re-enter the suit.
4. Objects should communicate interactivity with visual cues and support pickup, carry and release interactions.
5. Tool payloads are selected quickly and represented as mechanical modules.
6. The environment should have clear zones, stations, work surfaces, loads and visual landmarks.
7. A field guide should remain available on screen and teach controls without obscuring the viewport.
8. On narrow touch devices, use large touch targets and request landscape orientation for the full experience.

## Current interactions

- WASD movement and Shift boost.
- X toggles operator egress and suit re-entry.
- E picks up or releases a nearby load.
- Clicking a load can also initiate pickup.
- Number keys 1–3 select the manipulator, breaker and drill concepts.
- Touchscreen directional and action controls.
- Camera orbit and zoom.

## Tripo 3D

The first custom FORGE exosuit asset has been generated with Tripo HD v3.5. The connected account currently lacks model-export entitlement, so no GLB has been added yet. The procedural suit remains in place as a fallback. The intended next pipeline is GLB export, asset inspection, optimisation, and staged integration. If Tripo can provide separated part assets later, those can support richer assembly and inspection states.

## Performance approach

Use broadly supported GPU-accelerated WebGL as the baseline, not WebGPU-only rendering. Keep device pixel ratio bounded, reduce shadow and texture cost on mobile, avoid unnecessary draw calls and heavy post-processing, and test on real devices. Mobile performance is a measured target, not a guarantee from choosing an API.

## Prototype limitations

The current object interaction is simplified and not force-based physics. Character movement is a lightweight kinematic prototype, not a physically simulated powered gait. There is no inverse kinematics, collision-safe grasping, payload force calculation, dynamic balance, fall protection, actuator model, hydraulic/electrical power model, thermal analysis, or human-factors validation. All geometry and interactions are illustrative pending qualified engineering work.
