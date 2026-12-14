# FORGE — Industrial Exosuit Simulator

An interactive, browser-based concept simulator for a heavy-duty construction exosuit. FORGE explores the form, movement, modular tooling, operator envelope, assembly sequence, and basic work-zone selection of a powered industrial suit.

> **Concept simulation only.** This project is a visual and interaction prototype, not a validated engineering design, certified safety system, or build specification.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Current prototype — build 002

- Procedural low-poly industrial exosuit rendered with Three.js via React Three Fiber.
- Visible human operator mannequin inside the conceptual suit envelope.
- Separate support frame, lower-limb, torso, arm, helmet, and armor-panel subassemblies.
- Joint housings, actuator-like cylinders, link rods, and a wrist tool-coupling detail.
- Idle and illustrative walking animation with independent arm and leg motion.
- Exterior, internal-layout, and exploded inspection views.
- Modular right-arm tool heads: gripper, hydraulic breaker, and core drill concepts.
- Staged assembly slider that reveals the suit around the operator.
- Clickable pallet, demolition, and drilling work zones that select a matching tool.
- Lightweight procedural geometry; no large model downloads required.

## Controls

- Drag: orbit
- Scroll: zoom
- Right-drag: pan
- Click a highlighted work zone: select a task and its matching tool
- Use the control panel to switch motion, inspection view, tool module, and assembly progress.

## Engineering boundaries

The operator is a mannequin, not a validated ergonomic fit. The actuator and joint geometry is illustrative. The gait is animation, not biomechanical or dynamic simulation. Work-zone selection changes the selected task and tool only; it does not yet move the suit, manipulate objects, or simulate tool forces.

The prototype does not calculate load paths, actuator sizing, structural fatigue, power or thermal budgets, collision avoidance, inverse kinematics, dynamic balance, fall protection, or safe human-machine interaction. Those require qualified engineering analysis and controlled physical testing.
