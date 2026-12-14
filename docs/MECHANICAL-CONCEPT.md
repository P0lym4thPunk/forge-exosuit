# FORGE mechanical concept notes

These notes describe the visual design logic used by the browser prototype. They are not engineering specifications.

## Design intent

FORGE is a heavy-duty, human-operated construction-assist concept. The visual language prioritises a readable support structure, visible joint and actuator concepts, modular end-effectors, serviceable outer panels, and a distinct operator envelope.

## Current visual subassemblies

- **Operator envelope:** a simplified mannequin provides a scale and clearance reference. It is not an ergonomic or anthropometric model.
- **Hip/support frame:** a central cross-member concept that visually links the lower body and torso.
- **Lower-limb modules:** separate thigh and shin groups with knee pivots, link rods, and foot plates.
- **Torso module:** chest shell, central frame cues, and a rear backpack/power-pack concept.
- **Upper-limb modules:** shoulder and elbow pivots, forearm shells, actuator-like linkages, and wrist coupling.
- **Helmet/sensor module:** a separate upper assembly.
- **Armor panels:** visually distinct covers that can be inspected separately from the frame.
- **Tool modules:** gripper, breaker, and drill shapes attach at the right wrist interface.

## Interaction model

The assembly slider stages the visual groups in sequence: support frame, legs, torso, arms, helmet, and armor panels. The operator remains visible throughout. The exploded view offsets the subassemblies to make their grouping easier to inspect. The internal view emphasises frame and actuator-like elements.

Three site zones can be selected: material handling, surface demolition, and core drilling. Selecting a zone also selects its associated tool module. This is a task-selection interaction only; the prototype does not yet execute the task or move the exosuit to the target.

## Plausibility principles

1. Keep the primary load path legible: tool and arm loads should conceptually travel through the arm structure, shoulder frame, torso, hip frame, and legs rather than through decorative armour.
2. Distinguish a joint hinge from a powered actuator and its linkage.
3. Preserve operator range of motion, visibility, access, and emergency egress in future iterations.
4. Treat tool changes as mechanical interfaces with alignment, retention, power, and data connections—not cosmetic hand swaps.
5. Avoid implying that a single rigid gait suits every terrain, payload, or operator. Balance, compliant contact, and fall protection are substantial engineering problems.
6. Separate service panels from structural members so maintenance access remains plausible.
7. Treat all geometry as a communication aid until dimensions, loads, materials, mechanisms, and safety factors are supported by engineering analysis.

## Prototype limitations

The current model uses stylised procedural geometry and simple joint rotations. The mannequin is not a fitted human model. The animation is not inverse kinematics or gait control. There is no collision detection, object manipulation, dynamic balance, actuator model, load calculation, finite-element analysis, hydraulic/electrical power model, thermal analysis, fall-protection design, or human-factors validation. The assembly sequence is a visual staging effect, not a real deployment procedure.

Any physical design would require qualified mechanical, electrical, controls, occupational-safety, and human-factors engineering, followed by controlled testing.
