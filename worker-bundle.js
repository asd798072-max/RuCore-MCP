var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/guides.ts
var skin = `Working pattern in python:
import real
P = real.proportions('...')['size']                       # real numbers first
paint = real.mat('#20384f', .4, .2); dark = real.mat('#0a0a0b', 0, .7)
W = [(y, half width), ...]; H = [(y, height), ...]         # the outline from above and from the side
rows = []
for y in ys: w, h = real.follow(W, y), real.follow(H, y); rows.append([(0, y, low), (w * .9, y, low), (w, y, ...), ..., (0, y, h)])
body = real.loft('Body', rows, paint, mirror=True)
real.cut(body, outline, 'X', material=dark)                 # openings
s = real.on(body)                                           # make it after the cuts, once
s.seam(...); s.panel(...); s.trim(...); s.bolts(...)
Give every section the same number of points, and use 60 to 140 sections, closer together where the shape bends. Put two rows close together to make a crisp crease.`;
var GUIDES = {
  vehicle: `Vehicles
1. Proportions decide everything. Take length, width, height, wheelbase, track, tire size, overhangs, hood height, beltline and where the windshield starts from proportions, and write them as constants at the top. Place the wheels first and hang the body on them. The usual mistakes: hood too long, cabin too far back, wheels too small, body too high off the ground, windows too tall. Compare before detailing.
2. Inside out. Ladder frame or floor pan with pressed ribs, axles or control arms, springs and dampers, drive shaft, exhaust with muffler. Engine: block, heads, covers, intake runners, headers, pulleys with a belt, hoses, radiator, fan, battery, tanks, washer bottle, cables. Cabin: floor, seats with separate bolsters and headrests, dash, vents, screen, wheel with spokes, console, belts, mirror.
3. Skin. One seamless real.body for the whole car, roof included, from 7 to 9 guide lines: sill, lower door, middle, shoulder crease, beltline, roof edge, roof middle. Then take the doors, hood, tailgate and glass out of it with split, so every gap is real and every panel follows the same curve. Never set a cabin box on top of a body box. The side is never flat: rocker, a hollow above it, a shoulder crease, then it turns in. Seen from above the nose and tail are round: push the corners back by about 0.15 to 0.3. Cut wheel arches a little larger than the tire, the engine bay, the cabin and the lamp and grille openings, so there is real depth behind them.
4. Glass and roof. The windshield starts close to the hood's back edge, leans 28 to 32 degrees from flat on a car and a little steeper on an SUV, and reaches almost to the roof: more than 6 cm of paint above it looks like a forehead. Split the glass with a sink of 5 to 7 mm, put black trim around it, keep pillars thin. A black roof, roof rails and a small spoiler make it modern.
5. Hood, doors and trunk: the hood is its own sheet lying in a shallow step, with a braced inner sheet, so it can open. Doors are seams 5 to 6 mm wide that follow the surface, with handles, hinges, lock, mirror on an arm, window strip.
6. Face and tail. A flat front is the most common mistake. Build it in layers with 3 to 12 cm between them: the grille stands proud, lamps sit back in dark pockets that wrap around the corner, the bumper has deep side intakes and a lower mouth, a lip sticks out below. Grille with a frame, a dark back 10 cm behind it and separate bars or mesh; lamps as a dark housing, chrome rings, lens parts and a clear cover; bumper as a sweep that follows the nose; intakes, plate, badges, tow hooks, sensors. Give it a brand and face of your own.
7. Wheels: tire by lathe with a bulging wall and grooves, tread blocks set around it, rim as a deep barrel with a lip, spokes with real depth, nuts, drilled disc and caliper behind them.
8. Test it. Use the car op with the body, four wheels, and the hood and doors as opens, then drive over bumps and look: tires must not cut the arches at full travel, so leave 6 to 9 cm above them.
9. Paint about 0.4 metallic and 0.15 rough, glass nearly black and 0.03 rough, tires 0.9 rough. Too much chrome looks like a toy.
${skin}`,
  aircraft: `Aircraft and ships
Take span, length and height first. The fuselage or hull is one loft of 40 to 100 sections. Wings are lofts too: an airfoil outline of 16 to 24 points at root and tip, thinner, swept and twisted toward the tip, with a rounded cap. Cut out control surfaces with seams of 1 cm, add hinges and flap tracks. Engines: a lathe for the cowling with a real lip and depth, a spinner, 20 to 40 twisted blades by real.around, exhaust cone. Landing gear: strut, scissor links, brake hoses, doors, small fat tires. Skin panels are seams and rows of rivets along the frames. Windows are small: panels with a rounded outline and a frame. Add antennas, probes, lights, labels, fuel caps. For ships add deck planking, rails with posts, bollards, hatches, rigging, anchor, and a boot stripe at the waterline.
${skin}`,
  building: `Buildings
Real sizes: a storey is 2.8 to 3.2 m, a door 2.05 by 0.9, a sill at 0.9, a stair step 0.17 high and 0.28 deep, a wall 0.25 to 0.4 thick, a railing 1.0.
1. Walls are plates with thickness and holes for every opening, so windows sit back 10 to 15 cm. Never paint windows onto a wall.
2. A window is an outer frame, sash, glazing bars, glass, sill with a drip edge and a lintel. Write one function and call it for each. Doors have a frame, panels pressed in, hinges, handle, threshold, step.
3. Roof: rafters that show under the eaves, 40 to 60 cm of overhang, ridge, tiles or shingles in rows with small random turns, gutter as a sweep of a half round with brackets, downpipes, chimney with a cap and flashing.
4. What makes it real: plinth, corner stones, cornice as a sweep, balcony with a railing, lamps, vents, cables, house number, mailbox, steps, paving, planting against the wall.
5. Use the texture op for brick, plaster, wood and tiles, with repeat set to the real size.
6. Inside, if it can be seen: floors, skirting, stairs, furniture, a lamp that glows.
Put repeated parts such as tiles and bricks into one mesh with bmesh or real.join.`,
  face: `Human face modeling
Treat the face as anatomy, not a collection of primitive decorations. Work at a consistent real-world scale and keep a saved blockout before detail.
1. Establish cranial mass, jaw angle, chin projection, cheekbones, brow ridge and forehead as one readable silhouette. Compare front, profile and three-quarter views. The face must read correctly without eyes or materials.
2. Build eye sockets into the brow and cheek transition. Place eyeballs symmetrically but do not force identical eyelids: upper lids overlap the globe, lower lids support it, and both follow the eyeball curvature. Add inner and outer canthi, tear duct, lid margin and a shallow upper-lid crease.
3. Model each eye as layered geometry: sclera, limbal boundary, iris with radial color variation, pupil, corneal dome and restrained catchlights. Keep the pupil aligned with gaze. Avoid flat disks floating in front of the eyeball.
4. Shape the nose from bridge, radix, tip, alar wings, columella and recessed nostrils. Blend the wings into the cheeks; check the underside and profile.
5. Shape the mouth region before adding lips: philtrum, upper and lower muzzle planes, mouth opening and chin pad. Make upper and lower lips separate curved volumes with a clear border and corner transitions. If teeth are visible, make a coherent dental arch rather than a flat white strip.
6. Build ears with helix, antihelix, concha, tragus and lobe. Their angle and height must match the head in side and front views.
7. Add brows, lashes and hair only after the underlying forms work. Use grouped strands with flow and taper, not a solid helmet or a painted eyebrow.
8. Use clean, evenly spaced topology around eyelids, nostrils and lips. Keep supporting loops close to creases, avoid poles at corners, and test expressions or jaw movement before microdetail.
9. Materials: skin has broad subtle color variation and roughness variation; lips are slightly smoother; eyes are glossy but not mirror-like; cornea catches light without obscuring iris detail. Use soft neutral lighting and inspect close-ups.
10. Quality gate: inspect front, profile, three-quarter, top-down and close-up. Check symmetry, intersections, open seams, flipped normals, shading pinches and eye gaze. Fix silhouette and anatomy before pores or wrinkles.`,
  eyes: `Detailed realistic eye construction
Build eyes as a complete anatomical assembly embedded in the head. Never represent a realistic eye as a painted dot or a single sphere.
1. Create the socket first: brow ridge above, cheek support below, inner corner near the nose and outer corner following the eye line. The socket must visibly recess into the face.
2. Fit a spherical eyeball into the socket. The visible opening should expose only the needed portion of the globe; do not let the eyeball float outside the lids.
3. Add a sclera with a slightly warm off-white material, not pure white. Add a thin limbal ring at the iris boundary, then an iris surface with radial fibers, subtle crypts and a darker outer ring. Keep variation fine and directional.
4. Place a dark pupil centered on the actual gaze direction. The pupil must sit behind the corneal surface. Keep left and right gaze vectors consistent unless an intentional expression requires otherwise.
5. Add a shallow transparent corneal dome over iris and pupil. Its highlight should come from scene lighting; avoid oversized white highlight spheres. If transparent materials are limited, use a subtle glossy dome and one restrained catchlight.
6. Form upper and lower eyelids as curved strips that wrap the globe. The upper lid is fuller and overlaps more of the iris; the lower lid has a softer rim. Add inner and outer canthi, a small tear duct and a crease above the upper lid.
7. Add a waterline and subtle tear meniscus only if the renderer can show it cleanly. Add lashes as fine tapered curves along the upper lid, sparse on the lower lid. Brows follow the brow bone with grouped hair direction.
8. Test blinking and gaze by posing lids and eyeballs independently. Check the eye from front, side and three-quarter views; confirm both eyes share a believable focal target.
9. Keep topology dense only where curvature needs it. Use smooth shading, clean loops around the lid opening and no intersecting eyelid surfaces. Inspect reflections under neutral studio lighting.`,
  sculpt: `Professional sculpt workflow
Use sculpting to establish form and anatomy, not to hide weak topology or proportions.
1. Start with a clean, sufficiently subdivided base mesh. Save a duplicate before remeshing or destructive edits. Increase resolution only when the current surface cannot hold the feature you are sculpting.
2. Work in passes: primary masses, secondary planes and folds, then tertiary pores and fine marks. Do not add microdetail until silhouette and proportions pass inspection.
3. Use Draw and Clay for primary volume, Inflate for controlled fullness, Crease for deliberate folds, Sharp for narrow definition, Flatten and Scrape for planes, Pinch for tightening forms, Grab for silhouette edits, Smooth for cleanup and Mask to protect regions.
4. Use symmetry for the initial anatomy and turn it off for natural asymmetry. Keep brush radius proportional to the feature. Use low strength for eyelids, lips, fingers and other small forms.
5. Protect boundaries and thin features when smoothing. Do not smooth across eyelid rims, nostril openings, lip seams or garment edges. Avoid repeated smoothing that shrinks the whole form.
6. Inspect silhouette from front, side and three-quarter after each major pass. Use a grazing light to reveal lumps and pinching.
7. Separate distinct materials and parts when they need independent movement: eyeballs, teeth, tongue, hair shells, clothing and accessories.
8. Before finishing, inspect non-manifold edges, holes, self-intersections, stretched polygons and uneven density. Retopologize deforming areas before rigging.`,
  topology: `Production mesh topology and cleanup
1. Choose topology for the final use: evenly spaced quads for deforming characters, support loops around hard edges, and controlled triangulation only where it cannot distort.
2. Keep edge flow around eyes, mouth, shoulders, elbows, wrists, hips, knees and fingers. Loops should follow the shape and deformation, not merely create a dense grid.
3. Use Mirror while building symmetrical forms, then apply or preserve it according to the editing workflow. Check the center seam for doubled or unwelded vertices.
4. Use bevels and support loops for hard-surface edges; avoid excessive bevel segments on tiny details. Keep consistent widths and avoid overlapping bevels.
5. Inspect face orientation, normals, boundary edges, loose vertices, duplicate points, zero-area faces and self-intersections. Repair only after making a backup.
6. Unwrap UVs with seams hidden in natural boundaries. Keep texel density consistent across adjacent parts; avoid stretching around eyes, lips, fingers and curved surfaces.
7. Test subdivision at the intended level. Look for pinching, poles at high-curvature corners, uneven highlights and silhouette shrinkage.
8. For rigged characters, test extreme but plausible poses before adding final materials. Fix deformation topology at the joint rather than hiding it with clothing.`,
  materials: `Realistic material and skin look development
1. Match material response before adding texture. Use roughness to control highlight width, metallic only for actual metals, and restrained specular response for skin and fabric.
2. Skin needs broad low-frequency color variation, subtle roughness breakup and very fine pore detail. Avoid uniform high-contrast noise, which makes skin look damaged or synthetic.
3. Keep lips slightly smoother than surrounding skin; eye sclera warm off-white; iris detailed; cornea glossy; hair highlights narrow and directional; cloth roughness depends on weave.
4. Use separate material regions for skin, lips, wetline, eyes, teeth, nails, hair and garments. Avoid material boundaries cutting across visible anatomy.
5. Use soft key light, gentle fill and a rim light. Inspect under neutral lighting before dramatic color grading; strong colored light can hide bad geometry.
6. Use texture scale based on real dimensions. Pores must remain much smaller than wrinkles and facial folds. Keep bump amplitude subtle.
7. Validate from close-up and full-body distance. A material that looks good close up may become noisy at normal viewing distance.`,
  human: `Realistic human characters
Start with real proportions. Call real.proportions('person') and use the measurements as a guide, then establish the full-body silhouette in front, side and three-quarter views before detailing. Build a believable anatomy pass first: rib cage, pelvis, spine, shoulders, neck, upper/lower arms, hands, thighs, knees, calves and feet. Avoid mannequin-like cylinders; each transition needs anatomical volume and clean silhouette changes.
1. Head blockout: build the cranium, jaw, cheekbones, brow ridge, chin and neck as a coherent head form. Check the head from front, profile and three-quarter views. The jaw must transition naturally into the neck; do not leave a sphere sitting on a neck.
2. Eyes are a complete assembly, never two painted dots: shape a recessed socket; place a separate eyeball; add a limbal ring, iris surface with radial variation, dark pupil, subtle corneal bulge and small catchlights. Build upper and lower eyelids as curved strips that follow the eyeball surface, with thicker upper lids, inner and outer corners, tear duct and a natural crease above the upper lid. Add brows with individual grouped hairs and restrained lashes along the lid edge. Check gaze direction and bilateral alignment from front and three-quarter views.
3. Nose: create a continuous bridge, tip, alar wings, columella and two recessed nostrils. Avoid a simple cone. The nose must blend into the brow and cheeks.
4. Mouth: make upper and lower lips separate shaped volumes with a clear vermilion border and mouth seam. Add a mouth cavity behind them; when visible, include gums, individually shaped teeth and tongue. Check the lips in profile, not only from the front.
5. Ears: build the outer helix, antihelix, concha, tragus and lobe; make the opening visibly recessed. Attach them at the correct height and angle.
6. Skin and microdetail: use restrained layered color variation, subtle pores, fine roughness variation and small creases around eyelids, nose, lips, knuckles and forehead. Keep pores much smaller than wrinkles. Avoid uniform noise, deep random bumps or exaggerated lines. If the renderer supports subsurface scattering, use it subtly; otherwise rely on soft lighting, roughness and layered color.
7. Hair: create a scalp cap that follows the skull, then layered clumps and directional strands. Separate hairline, sideburns, brows and facial hair. Avoid a single smooth helmet shape. Keep strand geometry grouped efficiently.
8. Hands and feet: separate palm, back of hand, thumb and fingers with correct knuckles and tapered segments; build nails as small plates. Feet need heel, arch, ball and toes, not a single shoe-shaped lump.
9. Clothing: make garments as their own shells with thickness, seams, hems, collars, cuffs, folds at joints and believable material roughness. Keep skin and clothing separate so the rig can deform them correctly.
10. Finish: use clean topology around eyes, mouth, shoulders, elbows, knees and fingers; inspect for intersections, holes and pinching. Create a named skeleton with clavicles, upper/lower arms, hands, fingers, spine, neck, head, thighs, shins, feet and toes. Weight the mesh, pose it, and inspect deformation at shoulders, elbows, wrists, hips and knees. Take front, profile, three-quarter and close-up screenshots. Fix visible defects before adding more microdetail.
Build in passes: silhouette and proportions, facial planes, eye and mouth assemblies, hair and clothing, materials, then microdetail. Do not spend time on pores while the anatomy or eye placement is still wrong.`,
  rigging: `Character rigging and deformation
1. Build the skeleton from the pelvis outward: root, pelvis, spine chain, chest, neck, head, clavicles, upper arms, forearms, hands, fingers, thighs, shins, feet and toes.
2. Keep every child bone connected to its parent at the actual joint. Name bones consistently and use left/right suffixes.
3. Place joints inside the mesh, not on its surface. The shoulder sits inside the shoulder mass; elbows and knees follow their hinge direction.
4. Weight the mesh so nearby connected bones share influence smoothly. Keep unrelated limbs from pulling each other across the torso.
5. Test a neutral pose first, then shoulder raise, elbow bend, wrist turn, hip flex, knee bend and ankle rotation. Inspect the silhouette and volume at each joint.
6. Correct topology and weights where the mesh collapses, pinches or stretches. Do not hide bad deformation with oversized clothing.
7. Keep clothing and accessories separate when they need independent weights or rigid attachment. Share the body rig where appropriate.
8. Save a rest pose and test both mirrored and asymmetric poses before animation.`,
  animation: `Animation and timeline workflow
1. Start from a clean rest pose and decide the action's timing before adding keys. Use a consistent frame rate and keep the clip length deliberate.
2. Block the major poses first: contact, passing, extreme and recovery. Use stepped or linear timing while the motion is being designed.
3. Add secondary motion only after the main body reads clearly: head follow-through, hands, feet, cloth and accessories.
4. Rotate limbs around real joints. Keep feet planted during contact and avoid sliding by matching root travel to stride length.
5. Use ease-in/ease-out for natural acceleration. Reserve sharp cuts and holds for intentional beats.
6. For loops, compare the first and last pose and velocity. Make the cycle close without a visible pop.
7. Inspect from front, side and three-quarter views. Check ground contact, intersections, balance and silhouette.
8. Add sound cues after timing is stable, then render a short preview and inspect the whole clip.`,
  uv: `UV mapping and texture workflow
1. Apply or account for object scale before unwrapping. Keep the model's real proportions and avoid accidental non-uniform texture stretch.
2. Put seams along hidden edges, underside boundaries, garment seams and natural material transitions. Avoid placing seams across the center of a face or other focal surface.
3. Unwrap separate material islands logically. Keep texel density consistent between parts that appear together.
4. Rotate and pack islands with a clear margin. Avoid overlaps unless mirrored texture reuse is intentional.
5. Inspect a checker pattern from close-up and normal viewing distance. Correct stretched areas around curved forms, joints and narrow features.
6. Use procedural patterns for broad material identity, then add restrained color and roughness variation. Keep bump scale appropriate to real-world size.
7. Test under neutral lighting before approving the material. Metallic response belongs on metal, not skin, rubber or ordinary fabric.`,
  studio: `Studio scene and workspace workflow
1. Keep the scene organized with clear object names and logical collections for body, details, materials, rig, lights and cameras.
2. Separate modeling, sculpting, material, rigging and animation tasks into focused workspaces while preserving one shared scene.
3. Use the outliner to select and isolate objects; hide helpers and references without deleting them.
4. Keep transforms intentional. Set origins and pivots at useful joints or mechanical hinges before rigging and animation.
5. Use snapping and consistent increments for hard-surface alignment. Use local axes for parts built in their own orientation.
6. Save camera views for front, side, three-quarter and detail inspection. Use neutral lighting to judge geometry and materials.
7. Keep a clean undo history and save checkpoints before destructive remesh, topology replacement or large script runs.
8. Before delivery, check missing references, invalid meshes, loose geometry, material assignments, rig deformation and animation playback.`,
  creature: `Animals and non-human creatures
Use the sculpt op for the body, not python: one sculpt of 40 to 90 shapes at detail 150 to 180 where the device can handle it. For a human character, read the human guide instead.
1. Measure first: heads tall for a person, shoulder height and body length for an animal. Draw the skeleton in your mind, then lay muscles over it: ribcage, belly tucked up behind it, hips, shoulder blades, thigh, a thin shin, the heel high off the ground on dogs, cats and horses.
2. Head: skull, brow, cheek, muzzle, jaw as separate shapes, eye sockets cut in, nostrils and mouth cut. Eyes are separate glossy balls with an iris, pupil, a wet rim and lids from the sculpt. Teeth, tongue, claws and horns are lofts and sweeps that taper.
3. Break the symmetry: turn the head, shift the weight, stagger the feet.
4. Colors with Paint shapes, then fur, scales or bumps.
5. Large folds before small wrinkles. Wings: arm bones, long fingers, and a thin sheet between them that sags.
6. Give it bones with rig, named for what they are, and use act for walking, running and breathing. Look at it from the side at several times.`,
  weapon: `Props, tools and machines
Think about how it was made: milled blocks have small even bevels, cast parts are rounded with parting lines, sheet metal is thin with folded edges and pressed ribs, wood shows grain and worn corners, plastic has seams and screws.
1. Build it from the parts it can be taken apart into, each with its own material. Leave 1 to 2 mm gaps between them.
2. Bevel every hard edge. Vary it: 0.5 mm on steel, 3 mm on castings.
3. Three sizes of detail: the silhouette, then parts a hand could grab, then screws, knurling, labels, vents and wear. Leave calm areas between busy ones.
4. Grips fit a hand: 3 to 4 cm thick, 10 to 12 cm long.
5. Blades are lofts with a real edge, a fuller and a tang; gears need teeth that mesh; hoses and cables sag and end in fittings with clamps.
6. Use real.lathe for anything turned, real.plate with holes for brackets, real.around for bolt circles.`,
  furniture: `Furniture and interiors
Seat 0.45 high, table 0.75, worktop 0.9, wardrobe 2.0 to 2.3, bed 0.5, sofa 0.85 deep.
1. Wood: separate boards with 1 mm gaps, 2 to 3 mm bevels, legs that taper, rails and joints under the top, grain along each board.
2. Cushions: real.blob with power 4, or a loft that bulges, with piping as a sweep along the seam, a zip, buttons pulled in, and folds from a sheet with small waves. Never a plain box.
3. Metal frames are sweeps with rounded corners and feet with rubber pads.
4. Drawers and doors have gaps, handles, hinges and thickness. Leave one a little open.
5. Rooms need skirting, sockets, curtains with folds, a rug with thickness, books of different sizes, plants, cables and warm lamps.`,
  nature: `Trees, rocks and landscapes
1. Ground is a real.sheet with several sizes of waves: wide hills, middle bumps, small roughness. Flatten paths and shores.
2. A trunk flares into roots and its branches are sweeps that taper: each child is 0.6 to 0.7 as thick, leaves at 30 to 60 degrees, and droops under its weight. Three or four levels. Leaves are small bent planes in one mesh, thousands of them in clumps with gaps where sky shows.
3. Rocks: sculpt with cuts by turned boxes for flat faces, then bumps. Group a big one, some middle ones and many small ones, partly buried.
4. Use scatter for grass, stones and flowers, with sizes from 0.6 to 1.4, denser near trees and water.
5. Water is a flat glossy sheet slightly below the shore, with foam and wet darker ground at its edge.
6. Set lighting to a low sun, such as 17.0, so shapes show.`
};

// src/index.ts
import { DurableObject } from "cloudflare:workers";

// src/tools.ts
var vec = /* @__PURE__ */ __name((d) => ({ type: "array", items: { type: "number" }, minItems: 3, maxItems: 3, description: d }), "vec");
var str = /* @__PURE__ */ __name((d) => ({ type: "string", description: d }), "str");
var num = /* @__PURE__ */ __name((d) => ({ type: "number", description: d }), "num");
var three = /* @__PURE__ */ __name((d) => ({ type: "array", items: { type: "number" }, minItems: 3, maxItems: 3, description: d }), "three");
var pair = /* @__PURE__ */ __name((d) => ({ type: "array", items: { type: "number" }, minItems: 2, maxItems: 2, description: d }), "pair");
var layer = {
  type: "object",
  required: ["name"],
  additionalProperties: false,
  properties: {
    name: str("Name of the layer. Using the name of a layer the effect already has changes only the settings you give."),
    remove: { type: "boolean", description: "Take this layer out." },
    on: { type: "boolean" },
    look: { type: "string", enum: ["Soft", "Spark", "Smoke", "Flame", "Star", "Ring", "Square"], description: "What one particle looks like." },
    source: { type: "string", enum: ["Point", "Disc", "Ring", "Ball", "Box"], description: "The shape particles start from." },
    area: vec("Full width, depth and height of the source."),
    rate: num("Particles a second, nonstop. Up to 500. Set 0 for burst only."),
    burst: { type: "integer", description: "Particles let out all at once on every loop. Up to 1000." },
    delay: num("Seconds into the loop that the burst happens."),
    life: pair("Shortest and longest life in seconds."),
    speed: pair("Slowest and fastest start speed, in units a second."),
    spread: num("Degrees away from straight up: 0 is a beam, 180 is every direction."),
    gravity: num("Upward pull. -9.8 falls like water, a small positive value rises like heat."),
    drag: num("Slows particles down. 0 to 20."),
    swirl: num("Drifting and wandering. 0 to 50, usually below 3."),
    spin: num("Degrees a second."),
    stretch: num("Lengthens particles along their path, for sparks and rain. Usually 0 to 2."),
    size: three("Size at the start, middle and end of life."),
    colors: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 3, description: "Hex colors at the start, middle and end of life." },
    opacity: three("Opacity at the start, middle and end of life, 0 to 1. Start and end at 0 to avoid popping."),
    glow: num("0 covers what is behind it, like smoke. 1 adds light, like fire and magic."),
    vary: num("0 to 1. How much hue differs between particles.")
  }
};
var whole = /* @__PURE__ */ __name((d) => ({ type: "integer", description: d }), "whole");
var yes = /* @__PURE__ */ __name((d) => ({ type: "boolean", description: d }), "yes");
var TEXTURES = ["Brick", "Stone wall", "Cobblestone", "Concrete", "Asphalt", "Planks", "Wood", "Bark", "Grass", "Dirt", "Sand", "Snow", "Rock", "Marble", "Tiles", "Roof tiles", "Brushed metal", "Rusty metal", "Metal plates", "Fabric", "Leather", "Scales", "Fur", "Water", "Lava", "Camo"];
var EFFECTS = ["Fire", "Smoke", "Explosion", "Sparks", "Magic", "Portal", "Aura", "Fountain", "Rain", "Snow", "Fireflies", "Confetti"];
var VIEWS = ["corner", "front", "right", "back corner", "back", "left", "top", "low"];
var lump = {
  type: "object",
  additionalProperties: false,
  properties: {
    form: { type: "string", enum: ["Ball", "Limb", "Box", "Cylinder", "Ring"], description: "Limb runs from at to to, with a radius at each end. Ring is a doughnut lying flat." },
    how: { type: "string", enum: ["Add", "Cut", "Keep", "Paint"], description: "Add melts it on, Cut carves it out, Keep leaves only what is inside it. Paint changes nothing but the color inside it: bellies, socks, stripes, spots, lips, eye patches." },
    at: vec("Its center, or where a limb starts."),
    to: vec("Where a limb ends."),
    size: vec("Full width, depth and height of a Ball, Box or Cylinder."),
    rotation: vec("Degrees around x, y, z."),
    radius: num("Of a limb's start, or of a ring."),
    end_radius: num("Of a limb's end, or a ring's tube."),
    blend: num("How far this one melts into the rest. Leave out to use the step's blend, 0 for a crisp edge."),
    round: num("Rounds the edges of a Box or Cylinder."),
    mirror: yes("Also make it on the other side of x = 0."),
    color: str("Hex color. Colors run softly into each other over one skin. Up to 10 in one sculpt."),
    fur: num("Length of the fur here, times the step's fur. 0 for noses, pads and lips, 0.4 for faces and legs, 1.5 for manes and tails.")
  }
};
var section = { type: "object", required: ["at", "size"], additionalProperties: false, properties: { at: vec("Middle of this cross section."), size: pair("Its full width and height."), round: num("0 is a square, 1 an oval, in between a rounded box."), turn: num("Degrees turned about the way the body runs.") } };
var paint = {
  type: "object",
  required: ["kind"],
  additionalProperties: false,
  properties: {
    kind: { type: "string", enum: ["Noise", "Grain", "Cells", "Cracks", "Bricks", "BrickTone", "Tiles", "TileTone", "Stripes", "Dots", "Speckle", "Weave", "Scales", "Rings", "Veins", "Fill"], description: "Noise is clouds. Grain is long fibres. Cells gives each stone its own tone and Cracks draws the gaps between them; Bricks and BrickTone, and Tiles and TileTone, pair up the same way with the same scale and seed." },
    color: str("Hex color."),
    scale: pair("Repeats across and up, 1 to 64."),
    opacity: num("0 to 1."),
    cover: num("0 to 1, how much of the surface it covers."),
    sharp: num("0 is a soft edge, 1 a hard one."),
    warp: num("0 to 1, how much it wobbles."),
    height: num("Lit as if raised above 0 or sunken below, about -2 to 2."),
    seed: whole("Another number gives another layout.")
  }
};
var step = {
  type: "object",
  required: ["op"],
  additionalProperties: false,
  properties: {
    op: {
      type: "string",
      enum: ["mesh", "outline", "lathe", "pipe", "add", "text", "edit", "faces", "modifier", "boolean", "duplicate", "delete", "sculpt", "loft", "sweep", "along", "scatter", "texture", "uv", "effect", "rig", "act", "attach", "animate", "motion", "follow", "car", "drive", "light", "lighting"],
      description: "mesh: your own vertices and faces, the main way to build. outline: draw a flat outline with points and give it thickness, for walls, blades, panels and logos. lathe: spin a profile around the up axis, for vases, wheels, barrels and columns. pipe: a round tube along a path of vertices, for cables, limbs, handles and branches. add: a plain primitive, only for something that really is one or as a cutter for boolean. text: 3D letters. edit: move, resize or recolor an object. faces: change the faces of an object that point one way. modifier: add a non-destructive modifier. boolean: cut, join or intersect with another object. duplicate: copy an object. delete: remove an object. effect: a particle effect such as fire, smoke or magic, made from a preset, layers or both. Give object to change an existing one. sculpt: the mesh engine. Melts and carves shapes into one smooth skin, for creatures, characters, rocks, trees and anything organic. loft: a smooth body through cross sections, for hulls, cars, wings and limbs. sweep: draws the outline in points along a path of vertices, for rails, roads, trims, frames and tracks. along: copies of an object evenly along a path, for sleepers, posts, steps and fences. scatter: copies of an object all over the surface of on, for grass, trees, rocks and rivets. texture: a painted surface from a preset, your own paint layers or both. rig: puts bones into a sculpted body so it bends like a real animal or person. act: makes a rigged or attached body walk, run, breathe, attack or roar with feet that stay on the ground. The reply says when each foot lands. motion: a ready motion on an object. follow: carry an object along a path, nose first. Its front, -Y, points ahead. attach: make a part follow another, like a hand on an arm, and set the joint it turns around. animate: give an object keyframes, replacing any it had. car: makes a finished vehicle drivable, with a real spring and shock at every wheel. Give the body as object, wheels, and opens for a hood, doors or tailgate. Loose parts join the wheel or body they sit on by themselves. After it the user can press Drive in RuVoai and steer it. drive: a test drive of that car as animation, with the wheels, springs, body roll, engine and suspension sound worked out for real. act picks the course. car and drive need RuVoai 1.0.9. light: a lamp or spotlight. Give object to change an existing one. lighting: the sun, time of day, shadows and baseplate."
    },
    object: str("The object to act on, by name. Needed by every op that changes an existing object."),
    name: str("Name for the new object, or a new name when editing. Use paths like Car/Body/Hood to organize nested Roblox models."),
    shape: { type: "string", enum: ["Cube", "UvSphere", "IcoSphere", "Cylinder", "Cone", "Torus", "Plane", "Circle", "Grid", "Wedge", "CornerWedge", "Pyramid", "Tube", "Capsule", "Stairs", "Arch", "Gear", "Path"], description: "For add." },
    segments: { type: "integer", description: "Roundness for add, lathe and pipe, or the number of steps, teeth or cells." },
    rings: { type: "integer", description: "For add: second detail setting on spheres, toruses and grids." },
    inner: num("For add: inner radius of a Tube, Torus, Arch or Gear, or top radius of a Cone, from 0 to 0.98."),
    text: str("For text: what it says. For mesh on RuVoai 1.0.19+, pass a serialized Three.js BufferGeometry JSON string instead of vertices and faces (Y up)."),
    vertices: { type: "array", items: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 }, description: "For mesh: the points. For pipe, sweep, along and follow: the path, through every point given." },
    points: { type: "array", items: { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2 }, description: "For outline: corners [x, y] in order, never crossing itself. It lies flat and gets thicker upward, so use rotation to stand it up. For lathe: [radius, height] pairs from one end to the other. For sweep: the cross section, [right, up] from the path." },
    radius: num("For pipe."),
    faces: { type: "array", items: { type: "array", items: { type: "integer" }, minItems: 3 }, description: "For mesh: vertex numbers from 0, counter-clockwise seen from outside." },
    position: vec("Center of the object [x, y, z]. For duplicate: where the copy goes."),
    rotation: vec("Turn around x, y, z in degrees."),
    size: vec("Full width, depth and height [x, y, z] before rotation."),
    color: str("Hex color such as #C0392B."),
    metallic: num("0 to 1."),
    roughness: num("0 is mirror-smooth, 1 is matte."),
    glow: num("Light given off, 0 and up."),
    opacity: num("0 to 1."),
    smooth: { type: "boolean", description: "Smooth or flat shading." },
    visible: { type: "boolean" },
    side: { type: "string", enum: ["top", "bottom", "left", "right", "front", "back", "all"], description: "For faces: which faces, by the way they point in the object's own space." },
    action: { type: "string", enum: ["extrude", "scale", "inset", "bevel", "subdivide", "delete"], description: "For faces." },
    amount: num("For faces: distance to extrude, how much to scale (0.5 is half), or width of the inset or bevel. For outline: the thickness. For motion: how far in units, or degrees for Swing and Wave."),
    far_only: { type: "boolean", description: "For faces: only the outermost faces on that side, such as the tip you just extruded." },
    modifier: { type: "string", enum: ["Subsurf", "Mirror", "Array", "RadialArray", "Solidify", "Bevel", "Decimate", "Remesh", "Smooth", "SimpleDeform", "Displace", "Cast", "Wireframe", "Skin", "Screw", "Triangulate", "Weld"], description: "For modifier." },
    settings: {
      type: "object",
      description: "For car: {speed: top speed in units a second, 45 by default; power: 0.55; springs: bounces a second, 1 soft to 3 racing, 1.5; shocks: 0.32; travel: 0.42 of the wheel radius; steer: 32 degrees; grip: 1.05; drive: all|front|rear}. For modifier; anything left out keeps its default. Subsurf {levels}. Mirror {axis:[bool,bool,bool]}. Array {count, offset:[x,y,z], relative}. RadialArray {count, axis:0|1|2, angle}. Solidify {thickness}. Bevel {width, segs, angle}. Decimate {ratio}. Remesh {res}. Smooth {factor, iters}. SimpleDeform {kind:Twist|Bend|Taper|Stretch, axis, amount}. Displace {strength, scale, seed}. Cast {factor}. Wireframe {thickness}. Skin {radius, sides, smooth}. Screw {angle, steps, height}. Weld {dist}."
    },
    preset: { type: "string", enum: [.../* @__PURE__ */ new Set([...EFFECTS, ...TEXTURES, "None"])], description: `For effect, what to start from: ${EFFECTS.join(", ")}. On an existing effect it replaces its layers. For texture: ${TEXTURES.join(", ")}, or None to take it off.` },
    layers: { type: "array", items: layer, maxItems: 20, description: "For effect: layers to add or change, up to 8 in one effect. They are played together." },
    length: num("For effect: seconds before bursts repeat. For animate: length of the whole animation in seconds, shared by every object, 2 by default."),
    scale: num("For effect: overall scale, 1 by default."),
    keys: {
      type: "array",
      maxItems: 1e3,
      description: "For animate: keyframes. Everything in them is measured from where the object normally is, so a key with only a time is its normal pose.",
      items: {
        type: "object",
        required: ["time"],
        additionalProperties: false,
        properties: {
          time: num("Seconds from the start, 0 to 120."),
          move: vec("How far it has moved, along the scene's x, y and z."),
          turn: vec("Degrees turned around the scene's x, y and z axes, about its joint. Less than 180 from one key to the next."),
          scale: vec("Times its normal size, such as [1.2, 1.2, 0.8] for a squash."),
          ease: { type: "string", enum: ["Linear", "Sine", "Quad", "Cubic", "Expo", "Back", "Bounce", "Elastic", "Hold"], description: "How it goes from this key to the next. Sine by default." },
          way: { type: "string", enum: ["In", "Out", "InOut"], description: "In starts slowly, Out ends slowly. InOut by default." }
        }
      }
    },
    looped: { type: "boolean", description: "For animate: whether the whole animation repeats." },
    to: str("For attach: the object to follow, or an empty string to let go."),
    joint: vec("For attach, animate, motion and follow: the point in the scene the part turns around, such as the shoulder for an arm. Measured in the normal pose."),
    bones: { type: "array", maxItems: 80, description: "For rig: the skeleton, each bone from the joint it turns at to its other end. Name them for what they are, such as Thigh back L, Shin back L, Foot back L, Neck, Head, Jaw, Tail 1. Or give to instead, for clothes and armor that move with a body that has bones.", items: { type: "object", required: ["name", "from", "to"], additionalProperties: false, properties: { name: str("Its name."), from: vec("The joint it turns at."), to: vec("Its other end."), parent: str("The bone it hangs from."), thickness: num("How thick the body is around it.") } } },
    act: { type: "string", enum: ["Walk", "Run", "Trot", "Idle", "Jump", "Fly", "Swim", "Attack", "Wave", "Roar", "bumps", "jump", "slalom", "circle", "launch"], description: "For act, the ones with a capital. For drive, the course: bumps, jump, slalom, circle or launch, which is full throttle and then hard braking." },
    distance: num("For act: how far it goes, so the feet match the ground."),
    direction: vec("For act: which way, [0, -1, 0] by default."),
    light: { type: "string", enum: ["Point", "Spot"], description: "For light. Spots shine straight down until rotated." },
    brightness: num("For light: 0 to 100, usually 1 to 5."),
    range: num("For light: how far it reaches."),
    angle: num("For light: width of a spot's cone in degrees."),
    time_of_day: num("For lighting: hour from 0 to 24. 14 is a bright afternoon, 17.6 sunset, 22 night."),
    sun: num("For lighting: sun strength, 1 is normal."),
    shadows: { type: "boolean", description: "For lighting." },
    baseplate: { type: "boolean", description: "For lighting: show the checkered floor at z = 0. It is only a backdrop and isn't exported." },
    shapes: { type: "array", items: lump, maxItems: 200, description: "For sculpt: worked through in order, so cut after adding." },
    blend: num("For sculpt: how far shapes melt together, 0.1 by default. About a third of the thinner part looks natural."),
    detail: whole("For sculpt: cells along its longest side, 80 by default. 40 is chunky, 150 fine."),
    bumps: num("For sculpt: height of natural lumps all over, 0 by default."),
    bump_size: num("For sculpt: how wide those lumps are."),
    seed: whole("For sculpt and scatter: another number gives another result."),
    fur: num("For sculpt: length of real fur all over, such as 0.08 on a 1.5-unit animal. None by default."),
    scales: num("For sculpt: size of overlapping reptile scales all over. None by default."),
    comb: vec("For sculpt: the way the fur lies, backward and down by default."),
    soft: num("For sculpt: distance over which colors run into each other."),
    sections: { type: "array", items: section, minItems: 2, maxItems: 200, description: "For loft, from one end to the other." },
    closed: yes("For sweep, along, follow and loft: the path runs back into its start, such as a track."),
    curved: yes("For sweep, along, follow and loft: smooth through the points, on by default. Turn it off for straight runs with corners."),
    twist: num("For sweep: degrees it turns along the way."),
    taper: num("For sweep: size at the end, 1 is unchanged."),
    on: str("For scatter: the object whose surface to cover."),
    count: whole("For along and scatter: how many copies, up to 5000. They become one object. For sculpt: how many hairs, up to 30000, worked out by default."),
    sizes: pair("For scatter: smallest and biggest, times the original. [0.8, 1.2] by default."),
    spacing: num("For scatter: closest two may be."),
    upright: yes("For along and scatter: always stand straight up instead of leaning with the path or surface."),
    steep: num("For scatter: steepest slope covered in degrees, 60 by default. 180 covers undersides too."),
    paint: { type: "array", items: paint, maxItems: 12, description: "For texture: layers painted over the base or preset, in order." },
    base: str("For texture: hex color under everything."),
    repeat: num("For texture: real size of one repeat in units."),
    wheels: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 12, description: "For car: the wheels by name, each one whole wheel or its tire. Rims, discs and nuts inside it follow it." },
    opens: { type: "array", maxItems: 12, items: { type: "object", required: ["object", "turn"], additionalProperties: false, properties: { object: str("The part that swings open. Attach what sits on it to it first."), turn: vec("Degrees around x, y and z when open. A hood hinged at the windshield is about [-54, 0, 0]."), joint: vec("Where its hinge is in the scene.") } }, description: "For car: the parts that open." },
    motion: { type: "string", enum: ["Spin", "Bob", "Sway", "Swing", "Pulse", "Shake", "Bounce", "Wave", "PopIn", "DropIn", "FadeOut"], description: "For motion. All loop cleanly except PopIn, DropIn and FadeOut. Bob, Sway, Bounce and DropIn move along axis; Spin, Swing and Wave turn around it at the joint." },
    axis: vec("For motion: the scene's direction it moves along or turns around, up by default."),
    times: whole("For motion: how many turns, beats or bounces between start and end."),
    offset: num("For motion: 0 to 1, how far into the cycle it starts. Give neighbours different ones so they don't move in lockstep."),
    start: num("For motion and follow: seconds."),
    end: num("For motion and follow: seconds. The end of the animation by default."),
    face: yes("For follow: turn with the path, on by default."),
    coast: yes("For follow: gain speed downhill and lose it uphill, like a roller coaster."),
    with: str("For boolean: the other object. It is used up."),
    how: { type: "string", enum: ["subtract", "union", "intersect"], description: "For boolean." }
  }
};
var soundLayer = {
  type: "object",
  required: ["name"],
  additionalProperties: false,
  properties: {
    name: str("Using the name of a layer it already has changes only the settings you give."),
    remove: yes("Take this layer out."),
    on: { type: "boolean" },
    recording: str("Title of a real recording from find_sounds."),
    start: num("Seconds into the recording to begin."),
    speed: num("How fast it plays. Slower is also deeper and bigger: 0.5 turns a dog into a beast."),
    muffle: num("0 to 1, as if behind a wall or far away."),
    reverse: yes("Play it backwards."),
    at: num("Seconds in when it starts."),
    length: num("Seconds it lasts."),
    volume: num("0 to 1. Keep footsteps and small things below 0.4."),
    pan: pair("Left -1 to right 1, at the start and end, for things that pass by."),
    repeat: whole("How many times it happens."),
    gap: num("Seconds between repeats."),
    uneven: num("0 to 1. Real things are never perfectly regular, so keep it above 0.1.")
  }
};
var none = { type: "object", properties: {}, additionalProperties: false };
var nameOf = /* @__PURE__ */ __name((d) => str(d), "nameOf");
var TOOLS = [
  { name: "send_to_imo", title: "Send model to Imno", description: "Send visible geometry, textures and clips once to the user-paired Imno inbox. Requires explicit in-app permission. Never request passwords or codes.", inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: false, openWorldHint: true } },
  {
    "name": "scenes",
    "title": "Camera scenes",
    "description": "RuVoai 1.0.23+. List, set, play or clear the saved camera sequence. Use list before editing. Set replaces all shots in one undo step. Frame numbers at 60 fps, Z up. Move smoothly to the next shot unless cut is true. After set, use record_video with orbit 0 and no explicit camera to film the sequence.",
    "inputSchema": {
      "type": "object",
      "required": [
        "action"
      ],
      "properties": {
        "action": {
          "type": "string",
          "enum": [
            "list",
            "set",
            "play",
            "clear"
          ]
        },
        "shots": {
          "type": "array",
          "maxItems": 100,
          "items": {
            "type": "object",
            "required": [
              "frame",
              "eye",
              "target",
              "fov"
            ],
            "properties": {
              "frame": {
                "type": "integer",
                "minimum": 0,
                "maximum": 7200
              },
              "eye": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "minItems": 3,
                "maxItems": 3
              },
              "target": {
                "type": "array",
                "items": {
                  "type": "number"
                },
                "minItems": 3,
                "maxItems": 3
              },
              "fov": {
                "type": "number",
                "minimum": 10,
                "maximum": 110
              },
              "cut": {
                "type": "boolean"
              },
              "name": {
                "type": "string",
                "maxLength": 40
              }
            }
          }
        }
      }
    },
    "annotations": {
      "readOnlyHint": false,
      "destructiveHint": true,
      "openWorldHint": false
    }
  },
  {
    name: "get_scene",
    title: "Read the scene",
    description: "List every object in the open RuVoai project with its name, position, rotation, size, color, modifiers and face count.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "python",
    title: "Model with Python",
    description: "The best way to build anything detailed: Blender's Python, run inside RuVoai. bpy, bmesh, mathutils and math work as in Blender: meshes, curves, text, materials with Principled BSDF, all usual modifiers and operators, booleans, keyframes. A whole car, house or machine of hundreds of parts fits in one script, and the user watches it grow part by part.\nimport real adds shaping tools that save most of the typing. They return ordinary Blender objects:\nreal.mat('#7a1020', metallic, roughness, glow, alpha). Give it, or a hex color, as material below.\nreal.loft(name, sections, material, mirror=True): a skin over cross sections, each a list of [x, y, z]. With mirror they are only the +X half from bottom middle to top middle. For bodies, hulls, wings, bottles, limbs.\nreal.body(name, lines, material, along, across, creases, shape): the best start for a car, boat or helmet. One seamless smooth skin drawn with 6 to 9 guide lines, from the sill up to the roof. Each line runs from the middle of the front (x = 0) around the +X side to the middle of the back, all with the same number of points. creases are the numbers of lines that stay sharp, shape(p) can bulge it for fenders.\ns = real.on(body), then s.split(body, outline, side, name, gap, depth, material, sink): cuts a door, hood, tailgate or window out of the skin and gives it back as its own part that follows the same curve, with a real gap. Needs RuVoai 1.0.9, like real.body.\nreal.sheet(name, f, across, along, thickness, material): f(u, v) gives [x, y, z] for 0 to 1. For bent sheet metal, hoods, cloth, terrain. real.rib(t, start, end) is a soft step to press ribs and domes into it.\nreal.sweep(name, path, profile, material, closed): profile is a radius, a function of 0 to 1 for tapering, or [right, up] points. For pipes, hoses, horns, rails, trims, gutters.\nreal.lathe(name, [[radius, height], ...], material, at, axis): rims, tires, lamps, columns, knobs.\nreal.plate(name, outline, thickness, axis, at, material, bevel, holes). Outlines are [x, y] for Z, [x, z] for Y, [y, z] for X. real.rect(w, h, radius, at), real.circle(r, at) and real.curve(points, steps, closed) draw them.\nreal.cut(object, outline or object, axis, (from, to), at, material): a clean hole.\ns = real.on(body, ...) lays details onto a finished, curved surface: s.panel(outline, side, lift, sink, material, name) for lamps, windows, badges and hatches, s.seam(points, side, width, material) for door gaps, s.trim(points, side, radius, material) for raised strips, s.bolts(points, side, size, material), s.letters(text, at, side, size, material), s.at(u, v, side). side is '-Y' for the front with [x, z] points, '+X' or '-X' with [y, z], '+Z' with [x, y].\nreal.box(name, size, at, material, bevel, turn), real.blob(name, size, at, material, power) for cushions, real.mirror(objects) for the other side, real.around(object, count, center, axis), real.join(name, objects), real.follow([(y, width), ...], y) for smooth widths and heights along a body, real.proportions('pickup')['size'] for real measurements.\nThe reply has a picture, sizes, mistakes, what print wrote, and, once real.proportions was used, what differs from the real thing. To fix or add something, don't send the script again: give edit with the bits to replace in the last one, and it runs again in place of what it made. It has no files, network or packages, and stops after a minute.",
    inputSchema: { type: "object", properties: { code: str("The whole script."), edit: { type: "array", minItems: 1, maxItems: 60, items: { type: "object", required: ["find", "replace"], additionalProperties: false, properties: { find: str("Text that is in the last script exactly once."), replace: str("What takes its place. To add parts, find a line and give it back with new lines after it.") } }, description: "Instead of code: changes to the last script." }, look: yes("Set false to skip the picture and check.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "how_to",
    title: "Learn how to model it",
    description: "How a skilled modeler builds this kind of thing: the order of work, what parts the real one has, tricks and code patterns. Read the one that fits before building. It holds no ready-made models.",
    inputSchema: { type: "object", required: ["topic"], properties: { topic: { type: "string", enum: Object.keys(GUIDES) } }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "proportions",
    title: "Real measurements",
    description: "Real measurements of cars, pickups, people, animals, furniture and buildings. With compare it measures what you built and says in plain words what is too long, too high or in the wrong place, such as a hood that is too long. Fix those first, since wrong proportions spoil everything on top.",
    inputSchema: { type: "object", required: ["thing"], properties: { thing: str("Such as pickup, sedan, sports car, suv, person, horse, chair or house."), compare: yes("Measure the scene against it.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "blueprint",
    title: "See a blueprint",
    description: "Side, front, back side and top drawings to scale on a grid, without perspective, and the size and middle of every part. Shows what is off that a normal picture hides.",
    inputSchema: { type: "object", properties: { object: nameOf("Only this object.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "sculpt",
    title: "Sculpt organic geometry",
    description: "Create a continuous organic mesh with the RuVoai sculpt engine. Use shapes as blended or carved volumes for anatomy, faces, eyes, creatures and natural forms. This is a direct sculpt operation, not a primitive-placement shortcut. Inspect the returned image and run check_model after major edits.",
    inputSchema: {
      type: "object",
      required: ["shapes"],
      properties: {
        shapes: { type: "array", minItems: 1, maxItems: 200, items: lump, description: "Ordered volumes to add, cut, keep or paint into the continuous sculpt." },
        blend: num("Blend distance between volumes; use 0 for crisp transitions."),
        color: str("Base surface color as a hex value."),
        detail: whole("Surface detail resolution. Increase only when the current surface cannot hold the form."),
        bumps: num("Subtle surface relief amount."),
        bump_size: num("Scale of surface relief."),
        seed: whole("Repeatable detail seed."),
        soft: num("Softness of the generated coat."),
        fur: num("Fur length multiplier."),
        count: whole("Fur or scale strand count when enabled."),
        scales: num("Scale detail amount."),
        comb: vec("Direction used to comb generated coat or fur."),
        name: str("Name of the resulting sculpt."),
        position: vec("Object center [x, y, z]."),
        rotation: vec("Object rotation in degrees."),
        size: vec("Overall object size [x, y, z]."),
        metallic: num("Surface metallic response from 0 to 1."),
        roughness: num("Surface roughness from 0 to 1."),
        smooth: yes("Use smooth shading.")
      },
      additionalProperties: false
    },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "rig",
    title: "Rig a character or creature",
    description: "Create a real skeletal rig on an existing sculpted mesh. Supply named bones with parent links and joint-to-tip coordinates. RuVoai computes skin weights so the mesh deforms with the skeleton. Use get_scene first and keep the bone hierarchy anatomically connected.",
    inputSchema: { type: "object", required: ["object", "bones"], properties: { object: nameOf("Existing mesh object to rig."), bones: step.properties.bones }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "texture",
    title: "Create or edit a material",
    description: "Apply a procedural material to an existing object. Use a preset, a base color, or layered patterns such as grain, stone cells, cracks, bricks, tiles, weave, scales and marble veins. Material settings are baked into the project and remain editable through another texture call.",
    inputSchema: { type: "object", required: ["object"], properties: { object: nameOf("Existing object to receive the material."), preset: str("Optional RuVoai texture preset name."), paint: step.properties.paint, base: str("Base hex color below all layers."), repeat: num("Real-world size of one texture repeat."), metallic: num("Metallic response from 0 to 1."), roughness: num("Surface roughness from 0 to 1.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "animate",
    title: "Animate an object",
    description: "Create real object keyframes in the scene timeline. Key values are relative to the object's rest pose. Supports translation, rotation around its joint, scale, easing and looping. The animation is undoable as one operation.",
    inputSchema: { type: "object", required: ["object", "keys"], properties: { object: nameOf("Object to animate."), keys: step.properties.keys, looped: step.properties.looped, joint: step.properties.joint }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "uv",
    title: "Unwrap mesh UVs",
    description: "Generate UV coordinates for an existing mesh using box projection, smart angle-based chart packing, or spherical projection. Smart unwrap separates charts by face angle and packs them with a configurable margin.",
    inputSchema: { type: "object", required: ["object"], properties: { object: nameOf("Mesh object to unwrap."), action: { type: "string", enum: ["Box", "Smart", "Round"], default: "Smart" }, amount: num("For Smart: chart angle threshold in degrees, 1 to 89."), offset: num("For Smart: normalized chart margin, 0 to 0.25."), repeat: num("For Box: projection scale."), face: yes("For Round: use spherical projection.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "act",
    title: "Create a character action",
    description: "Generate a rig-aware character or creature action with grounded foot contacts and coordinated body motion. Supports idle, walk, run, trot, jump, fly, swim, wave and roar. Use a rigged object and provide distance for grounded travel.",
    inputSchema: { type: "object", required: ["object", "act"], properties: { object: nameOf("Rigged character or creature root object."), act: step.properties.act, start: step.properties.start, end: step.properties.end, times: step.properties.times, amount: step.properties.amount, distance: step.properties.distance, direction: step.properties.direction }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "motion",
    title: "Apply procedural motion",
    description: "Create a procedural animation such as spin, bob, sway, swing, pulse, shake, bounce, wave, pop-in, drop-in or fade-out. Motion becomes actual timeline keyframes and can be previewed or edited.",
    inputSchema: { type: "object", required: ["object", "motion"], properties: { object: nameOf("Object to animate."), motion: step.properties.motion, axis: step.properties.axis, times: step.properties.times, offset: step.properties.offset, start: step.properties.start, end: step.properties.end, joint: step.properties.joint, amount: step.properties.amount }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "effect",
    title: "Create a particle effect",
    description: "Create or edit a layered particle effect such as fire, smoke, sparks, rain, snow, magic or a portal. Each layer has real emission, lifetime, motion, color, opacity and size settings.",
    inputSchema: { type: "object", properties: { object: nameOf("Existing effect to edit; leave out to create one."), preset: step.properties.preset, layers: step.properties.layers, length: step.properties.length, position: step.properties.position, rotation: step.properties.rotation, size: step.properties.size }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "lighting",
    title: "Set scene lighting",
    description: "Adjust the scene's sun strength, time of day, shadows and baseplate. Use it to establish neutral modeling light or a deliberate environment mood.",
    inputSchema: { type: "object", properties: { time_of_day: step.properties.time_of_day, sun: step.properties.sun, shadows: step.properties.shadows, baseplate: step.properties.baseplate }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "build",
    title: "Build",
    description: "Add and change objects in RuVoai. Give all the steps for one idea together: they run in order and undo as one. If a step fails, nothing is changed and the reply names the step. Model real meshes: one object can be extruded, scaled, inset, beveled and cut many times. The reply already holds a picture from two sides and lists floating parts and holes, so there is no need to ask for them. Send big batches: one detailed build is much faster than many small ones.",
    inputSchema: { type: "object", required: ["steps"], properties: { steps: { type: "array", minItems: 1, maxItems: 200, items: step }, look: yes("Set false to skip the picture and check, when more builds follow at once.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "screenshot",
    title: "See the 3D view",
    description: "Take a picture of the 3D view. On RuVoai 1.0.20+, a named view moves your floating camera cube and leaves the user's camera in place. Give time to freeze animations and particle effects at that moment.",
    inputSchema: { type: "object", properties: { view: { type: "string", enum: ["current", "corner", "front", "back", "left", "right", "top"], default: "current" }, time: num("Seconds into the animation or effects, such as 0.3 for the peak of an explosion. Pauses them there.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "look_around",
    title: "Look from all sides",
    description: "See the model from several sides in one picture, or from exactly where you like with from and at. The user's own view doesn't move. The best way to check your work.",
    inputSchema: { type: "object", properties: { views: { type: "array", items: { type: "string", enum: VIEWS }, maxItems: 9, description: "Six useful sides by default. Give one for a bigger picture." }, object: nameOf("Fill the picture with this object."), from: vec("Where the camera stands. Give at too."), at: vec("What it looks at."), time: num("Seconds into the animation and effects.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "script",
    title: "Build with a script",
    description: 'Run a short program that makes building steps, for anything with maths, repetition or thousands of parts: spiral stairs, coaster tracks, cities, gears, forests, choreography. The language is Rhai, close to JavaScript. Call step(#{ op: "add", shape: "Cube", position: [x, y, z] }) with exactly the fields a build step takes, up to 5000 times. Maps start with #{ and text can hold values as `Post ${i}`. There is let, if, while, loop, for i in 0..10, fn, arrays with push and len, and sin, cos, tan, sqrt, abs, floor, PI(), rad(degrees), deg(radians), lerp(a, b, t), rand(), rand(a, b), seed(n) and print. Angles for sin and cos are in radians. scene holds what get_scene gives. Functions can\'t see variables outside them and get copies of what they are given, so have them return what they make: parts += leg(0.2). Whole-number division drops the rest, so write 1.0 / 3. All steps run at the end, in order, and undo as one; if anything fails nothing changes. Put many repeated parts into one mesh, or use along and scatter, instead of thousands of objects.',
    inputSchema: { type: "object", required: ["code"], properties: { code: str("The program."), look: yes("Set false to skip the picture and check in the reply.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "check_model",
    title: "Check for mistakes",
    description: "Measures the model and lists parts that float without touching anything, with the gap and the nearest part, and meshes with holes or turned inside out. Run it after building and fix what it finds, since small gaps are hard to see in pictures.",
    inputSchema: none,
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "roblox_car",
    title: "Get the car's Roblox code",
    description: "The Luau script that makes the car in the scene drive in Roblox: springs at every wheel, steering, a driver's seat, hood and doors that open, and a bumpy test track. Use the car op first. Give the user the whole script with these steps: export the car as GLB in RuVoai, import it in Studio with Import 3D, put the script in a Script inside the model, press Play. The user can also save it themselves in RuVoai under Export, LUAU. Needs RuVoai 1.0.9.",
    inputSchema: none,
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "find_sounds",
    title: "Find real sounds",
    description: "Searches real recordings by what they are, such as boots on gravel, metal gate or lion. Some are built in, many more come from free sound libraries. Use the titles in the sound tool.",
    inputSchema: { type: "object", required: ["words"], properties: { words: str("One to three plain words.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: true }
  },
  {
    name: "sound",
    title: "Make a sound effect",
    description: "Make or change a sound effect from real recordings, one or several layered. Call find_sounds first. The user hears it, and the reply measures its loudness and tone over time so you can judge it. Give plays to put it into the animation, on the very moments the picture needs, such as each footfall that act reported. It is also heard in recorded videos.",
    inputSchema: { type: "object", required: ["name"], properties: { name: str("The sound's name. An existing name changes that sound."), recording: str("The main recording, by title or by a few words for it."), layers: { type: "array", items: soundLayer, maxItems: 16 }, start: num("Seconds into the recording to begin."), speed: num("How fast the recording plays. Slower is deeper."), length: num("Seconds, up to 30."), volume: num("0 to 1."), room: num("0 to 1, how much echo is heard."), space: num("0 is a small room, 1 a huge hall or valley."), looped: yes("Runs on without a seam, for engines, rain and wind."), plays: { type: "array", items: { type: "number" }, maxItems: 200, description: "Seconds in the animation when it plays. An empty list takes it out." }, remove: yes("Delete the sound.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "record_video",
    title: "Record a video",
    description: "Film the scene with its animation, effects and sounds as an MP4 for the user, and see moments from it yourself. It films from the user's view, a named view, or a camera of your own that can move from from/at to to_from/to_at or circle with orbit. Filming takes a while: if the reply says it is still going, call again with check.",
    inputSchema: { type: "object", properties: { length: num("Seconds, 0.3 to 30. The whole animation by default."), start: num("Seconds into the animation to begin."), view: { type: "string", enum: ["current", ...VIEWS] }, object: nameOf("Fill the frame with this object."), from: vec("Where the camera stands."), at: vec("What it looks at."), to_from: vec("Where the camera ends up."), to_at: vec("What it looks at in the end."), orbit: num("Degrees the camera circles, 360 for once around. 0 stays still."), shape: { type: "string", enum: ["wide", "tall", "square"] }, sound: { type: "boolean", default: true }, chase: nameOf("The camera travels along with this object, such as a car's body."), check: yes("Get the video you started earlier.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "add_reference",
    title: "Add a reference",
    description: "Pin a picture, GIF or MP4/MOV video in the studio to work from, and see it. Give url, which must lead straight to the file and not to a page about it, or data for a small picture you have. Videos on sites like YouTube can't be opened.",
    inputSchema: { type: "object", properties: { url: str("https address of the file, up to 25 MB."), data: str("The picture itself in base64."), name: str("What to call it.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true }
  },
  {
    name: "see_reference",
    title: "See a reference",
    description: "Look at a picture or video pinned in the studio, by you or by the user. A video comes as a sheet of moments; give start and end to look closely at one movement.",
    inputSchema: { type: "object", properties: { name: str("The newest one by default."), start: num("Seconds."), end: num("Seconds."), remove: yes("Unpin it.") }, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false }
  },
  {
    name: "library",
    title: "Browse what is ready-made",
    description: "Lists every texture, sound, effect and motion preset. Give kind and name to see all layers of one, a good start for making your own.",
    inputSchema: { type: "object", properties: { kind: { type: "string", enum: ["all", "textures", "sounds", "effects"] }, name: str("One preset.") }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "undo",
    title: "Undo",
    description: "Undo the last change in RuVoai. It may be one the user made, so only use it right after your own build.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false }
  },
  {
    name: "redo",
    title: "Redo",
    description: "Bring back what was just undone.",
    inputSchema: none,
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false }
  }
];
var INSTRUCTIONS = "RuVoai is a 3D modeling app running on the user's computer. Z is up, the front faces -Y, and right is +X. The floor is at z = 0, and positions are object centers, so a 2-unit cube resting on the floor sits at z = 1. Call get_scene before changing an existing scene.\n\nBuild like a skilled 3D modeler. Do not assemble things out of stacked primitives such as cubes, spheres and cylinders. That looks crude, and users have asked for real modeling. Instead:\n0. For anything detailed, read how_to for it, get its proportions, and write it in python in one or two long scripts. Build it the way the real one is built, from the inside out: what carries it, what moves it, what people sit on or use, then the skin, then everything fixed to the skin. Aim for 150 to 400 parts on a vehicle or machine: panels with gaps, stepped frames, lamps with lenses inside, vents with blades, bolts, handles, hoses, labels. Never stop at the outer shape.\n1. Plan the silhouette, real proportions and separate parts first. Compare with proportions as soon as the body stands and fix that before adding detail.\n2. With build steps, make each part a real mesh: sculpt for anything alive or natural, loft for bodies that change shape along their length, outline for anything with a drawn shape, lathe for anything round, sweep and pipe for what follows a path, and mesh for custom forms. \n3. Shape it with faces: extrude, then scale the new end (far_only) to taper, and repeat to grow necks, legs, roofs and blades. Inset then extrude inward for windows, panels and sockets.\n4. Cut openings with boolean, and round hard edges with a small Bevel modifier. Use Subsurf for organic forms, Mirror for symmetry, Array for repeats and Solidify for thin shells.\n5. Add the small details that sell it: trims, seams, frames, bolts and thickness on edges, and use texture for brick, wood, stone, metal, fabric and ground instead of flat color.\n6. Every python, build and script answers with a picture and a list of mistakes. Fix what looks wrong: gaps, wrong scale, flat or blocky areas, missing detail. Do at least two rounds.\nWork fast by planning first and then sending a lot at once: the whole model in one large script, then one or two large rounds of detail sent as edits to it. Don't build part by part with a look after each. Fewer calls, more in each, and never less detail.\nFor human characters, call how_to with topic human before modeling. Build anatomy and proportions before detail. Each eye must be a complete assembly: recessed socket, eyeball, iris, pupil, subtle corneal bulge, catchlights, curved upper and lower eyelids, inner/outer corners, tear duct, brow and lashes. Model the nose bridge, tip, alar wings and recessed nostrils; separate upper/lower lips, mouth cavity, teeth, tongue and detailed ears. Then build hair, hands, clothing, skin materials and restrained microdetail. Inspect front, profile, three-quarter and close-up views; repair intersections and test rig deformation. Never treat a human face as two spheres and a painted mouth. For animals and non-human creatures, use the creature guide, build a coherent anatomy-based sculpt, add species-specific details, then rig and animate it.\nIf the user or the scene has a reference, call see_reference first and compare your pictures with it.\nUse add only for something that really is a plain primitive, or as a cutter for boolean.\n\nFor fire, smoke, magic, weather, explosions and other VFX, use the effect op. Never model them out of meshes. Work like a VFX artist:\n1. Start from the closest preset, then change its layers by name to fit the idea. Presets are about 1 to 3 units across, so set scale to match the scene.\n2. Stack layers with different jobs: a bright glowing core, a softer body, fast stretched sparks and slow smoke without glow.\n3. Change size, color and opacity over life. Hot things go from pale to saturated to dark, and everything should fade out.\n4. Effects point up. Use rotation to aim them, and position to put them at the source, such as the tip of a torch.\n5. Take screenshots at several times, such as 0.1, 0.4 and 1, because one moment says little about an effect. After the last picture, run any build step or tell the user to press play.\nget_scene lists every effect with all its layers and settings.\n\nTo animate, work like a character animator:\n1. Build moving parts as separate objects. Attach each to the part it hangs from, hand to forearm to upper arm to torso, and give it a joint where it really bends. Moving a part carries everything attached to it.\n2. Send all the parts' keys in one build. Start loops and end them on the same pose, so they repeat without a jump.\n3. Block the main poses first, then add anticipation before big moves, overshoot after them, and offset the timing of arms, head and tail by a few hundredths of a second so nothing moves in lockstep.\n4. Pick easing on purpose: Sine for living things, Quad In for falling, Back or Elastic Out for snappy arrivals, Bounce Out for landing, Linear for wheels and machines.\n5. Keep feet on the floor and weight believable. Take screenshots at several times from the side and front, then fix the poses.\n6. Use motion for simple loops and arrivals, and follow for anything that travels: trains, cars, birds, cameras' subjects. Then record_video and watch it, since stills hide bad timing.\n7. A vehicle with wheels gets the car op once it is built, then drive for a test. Never animate its wheels or bounce by hand. Film it with chase set to its body, once from the front corner and once low and close to a front wheel to see the springs work. Offer the user its Roblox code.\n\nFor sound, call find_sounds for real recordings and layer what really makes the noise: a hit is the strike, the body ringing and bits falling; a car is the engine, the tyres and the wind. Keep some unevenness, a little room, and small things quiet. Never make beeps or 8-bit tones. Play sounds on the very moment something lands; act tells you when feet do.\n\nFor mood, use lighting for the time of day and light for lamps, torches, screens and spotlights. Up to 8 lights are drawn at once.";

// src/index.ts
var KEY = /^[0-9a-f]{40}$/;
var VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
var MAX_BODY = 8e6;
var WAIT = 5e4;
var MAX_FILE = 25e6;
var BACK = 25e3;
var RECENT = 60 * 6e4;
var index_default = {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (!env.ROOMS) return new Response("This Worker is missing its ROOMS binding. Deploy it from the GitHub repository, which adds it for you. The steps are in mcp/README.md.\n", { status: 500 });
    if (path === "/health") return Response.json({ service: "RuCore-MCP", version: 1 });
    const viaLink = path.match(/^\/mcp\/([^/]+)\/?$/);
    const key = viaLink ? viaLink[1] : path === "/app" ? (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "") : "";
    if (!KEY.test(key)) return new Response("Not found\n", { status: 404 });
    return env.ROOMS.get(env.ROOMS.idFromName(key)).fetch(req);
  }
};
var Room = class extends DurableObject {
  static {
    __name(this, "Room");
  }
  waiting = /* @__PURE__ */ new Map();
  arrivals = /* @__PURE__ */ new Set();
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }
  async fetch(req) {
    if (new URL(req.url).pathname === "/app") {
      if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected a WebSocket\n", { status: 426 });
      for (const old of this.ctx.getWebSockets()) old.close(4e3, "RuVoai connected from another window");
      const { 0: client, 1: server } = new WebSocketPair();
      this.ctx.acceptWebSocket(server);
      for (const go of [...this.arrivals]) go();
      return new Response(null, { status: 101, webSocket: client });
    }
    if (req.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    const body = await req.text();
    if (body.length > MAX_BODY) return new Response("Too large\n", { status: 413 });
    const from = caller(req);
    let msg;
    try {
      msg = JSON.parse(body);
    } catch {
      return Response.json(fail(null, -32700, "Invalid JSON"), { status: 400 });
    }
    const out = (await Promise.all((Array.isArray(msg) ? msg : [msg]).map((m) => this.rpc(m, from)))).filter((r) => r !== null);
    if (!out.length) return new Response(null, { status: 202 });
    const hello = Array.isArray(msg) ? void 0 : msg.method === "initialize" ? msg : void 0;
    return Response.json(Array.isArray(msg) ? out : out[0], hello && { headers: { "Mcp-Session-Id": `${crypto.randomUUID()}.${pack(named(hello))}` } });
  }
  async rpc(m, from) {
    if (!m || typeof m !== "object" || typeof m.method !== "string") return m && typeof m === "object" && ("result" in m || "error" in m) ? null : fail(null, -32600, "Invalid request");
    if (m.id === void 0 || m.id === null) return null;
    const ok = /* @__PURE__ */ __name((result) => ({ jsonrpc: "2.0", id: m.id, result }), "ok");
    switch (m.method) {
      case "initialize": {
        const v = m.params?.protocolVersion;
        this.tell({ id: crypto.randomUUID(), tool: "connect", args: {}, from: named(m) });
        return ok({ protocolVersion: VERSIONS.includes(v) ? v : VERSIONS[0], capabilities: { tools: {} }, serverInfo: { name: "rucore-mcp", title: "RuCore-MCP", version: "1.0.0" }, instructions: INSTRUCTIONS });
      }
      case "ping":
        return ok({});
      case "tools/list":
        return ok({ tools: TOOLS });
      case "tools/call": {
        const name = m.params?.name;
        if (!TOOLS.some((t) => t.name === name)) return fail(m.id, -32602, `Unknown tool: ${name}`);
        const args = m.params?.arguments ?? {};
        if (name === "how_to") {
          const g = GUIDES[String(args.topic)];
          return ok({ content: [{ type: "text", text: g ?? `There is no guide for that. There are: ${Object.keys(GUIDES).join(", ")}` }], isError: !g });
        }
        const r = name === "add_reference" ? await this.reference(args, from) : await this.ask(name, args, from);
        const content = [{ type: "text", text: r.text }];
        if (r.image) content.unshift({ type: "image", data: r.image, mimeType: "image/jpeg" });
        return ok({ content, isError: !r.ok });
      }
      default:
        return fail(m.id, -32601, `Unknown method: ${m.method}`);
    }
  }
  app() {
    return this.ctx.getWebSockets().filter((w) => w.readyState === WebSocket.OPEN).at(-1);
  }
  tell(m) {
    try {
      this.app()?.send(JSON.stringify(m));
    } catch {
    }
  }
  /** Fetches the file here, so the user's own device never opens an address an AI chose. */
  async reference(a, from) {
    const no = /* @__PURE__ */ __name((text) => ({ ok: false, text }), "no");
    let file, name = typeof a?.name === "string" ? a.name : "";
    if (typeof a?.data === "string" && a.data) {
      file = a.data.slice(a.data.lastIndexOf(",") + 1).replace(/\s/g, "");
      if (!/^[A-Za-z0-9+/]+=*$/.test(file)) return no("data must be the file in base64.");
    } else {
      let u;
      try {
        u = new URL(String(a?.url ?? ""));
      } catch {
        return no("Give the https address of a picture or video, or the picture itself as data.");
      }
      if (u.protocol !== "https:" || u.port || u.username || !/\.[a-z][a-z0-9-]*$/i.test(u.hostname)) return no("url must be a public https address.");
      let r;
      try {
        r = await fetch(u, { headers: { Accept: "image/*,video/*", "User-Agent": "RuVoai/1.0" }, signal: AbortSignal.timeout(2e4) });
      } catch {
        return no("That address didn't answer.");
      }
      if (!r.ok || !r.body) return no(`That address answered with error ${r.status}. Try another copy of the file.`);
      if (/html|json|xml|text/.test(r.headers.get("Content-Type") ?? "")) return no("That address leads to a page, not to a file. Use the address of the picture or video itself.");
      const parts = [];
      let n = 0;
      try {
        for await (const p of r.body) {
          n += p.length;
          if (n > MAX_FILE) {
            return no("That file is over 25 MB.");
          }
          parts.push(p);
        }
      } catch {
        return no("The download broke off.");
      }
      const all = new Uint8Array(n);
      n = 0;
      for (const p of parts) {
        all.set(p, n);
        n += p.length;
      }
      file = all;
      if (!name) try {
        name = decodeURIComponent(u.pathname.split("/").pop() ?? "");
      } catch {
      }
    }
    return this.ask("add_reference", { name: name.slice(0, 60) || "Reference" }, from, file);
  }
  async ask(tool, args, from, file) {
    if (!this.app() && Date.now() - (await this.ctx.storage.get("left") ?? 0) < RECENT) await new Promise((done) => {
      const end = /* @__PURE__ */ __name(() => {
        clearTimeout(t);
        this.arrivals.delete(end);
        done();
      }, "end");
      const t = setTimeout(end, BACK);
      this.arrivals.add(end);
      if (this.app()) end();
    });
    const ws = this.app();
    if (!ws) return { ok: false, text: "RuVoai isn't connected. Ask the user to open RuVoai, tap Connect AI and turn it on. On a phone it goes on working in the background if Build in the background is on there, for up to an hour between requests." };
    const id = crypto.randomUUID();
    return new Promise((done) => {
      const end = /* @__PURE__ */ __name((r) => {
        clearTimeout(t);
        this.waiting.delete(id);
        done(r);
      }, "end");
      const t = setTimeout(() => end({ ok: false, text: "RuVoai didn't answer in time. Its window may be minimized or busy. The change may still go through, so check the scene before trying again." }), WAIT);
      this.waiting.set(id, end);
      try {
        if (typeof file === "string") for (let i = 0; i < file.length; i += 6e5) ws.send(JSON.stringify({ id, part: file.slice(i, i + 6e5) }));
        else if (file) for (let i = 0; i < file.length; i += 45e4) ws.send(JSON.stringify({ id, part: base64(file.subarray(i, i + 45e4)) }));
        ws.send(JSON.stringify({ id, tool, args, from }));
      } catch {
        end({ ok: false, text: "RuVoai just disconnected. Try again in a moment." });
      }
    });
  }
  webSocketMessage(_ws, data) {
    if (typeof data !== "string") return;
    try {
      const r = JSON.parse(data);
      this.waiting.get(r.id)?.({ ok: r.ok === true, text: String(r.text ?? ""), image: typeof r.image === "string" ? r.image : void 0 });
    } catch {
    }
  }
  webSocketClose(ws) {
    if (this.ctx.getWebSockets().some((w) => w !== ws && w.readyState === WebSocket.OPEN)) return;
    void this.ctx.storage.put("left", Date.now());
    for (const end of [...this.waiting.values()]) end({ ok: false, text: "RuVoai was closed or lost its connection." });
  }
  webSocketError(ws) {
    this.webSocketClose(ws);
  }
};
function base64(b) {
  let s = "";
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(s);
}
__name(base64, "base64");
var named = /* @__PURE__ */ __name((m) => String(m.params?.clientInfo?.title ?? m.params?.clientInfo?.name ?? "").slice(0, 60), "named");
var pack = /* @__PURE__ */ __name((s) => [...new TextEncoder().encode(s)].map((b) => b.toString(16).padStart(2, "0")).join(""), "pack");
function caller(req) {
  const hex = (req.headers.get("Mcp-Session-Id") ?? "").match(/^[0-9a-f-]{36}\.((?:[0-9a-f]{2})+)$/)?.[1];
  return hex ? new TextDecoder().decode(new Uint8Array(hex.match(/../g).map((h) => parseInt(h, 16)))) : (req.headers.get("User-Agent") ?? "").slice(0, 60);
}
__name(caller, "caller");
var fail = /* @__PURE__ */ __name((id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }), "fail");
export {
  Room,
  index_default as default
};
//# sourceMappingURL=index.js.map
