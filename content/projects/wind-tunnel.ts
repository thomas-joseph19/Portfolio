import { Project } from "./_schema";

export const windTunnelProject: Project = {
  slug: "wind-tunnel",
  title: "Subsonic Open-Return Benchtop Wind Tunnel",
  shortDescription:
    "In-progress wooden benchtop wind tunnel built to aerodynamically test 1:64 scale Hot Wheels cars—featuring a 12×12 in drinking-straw honeycomb inlet, a straight-walled 15 in contraction cone (6.38:1 ratio), a 4.75×4.75×16 in test tube, and a variable-speed 120 mm AC axial muffin fan.",
  fullOverview:
    "Every kid argues over which Hot Wheels car is actually the fastest—this build puts that question into real airflow. Designed and fabricated out of wood as an experimental benchtop testbed, this open-return subsonic wind tunnel is sized to evaluate how different 1:64 scale Hot Wheels body shapes handle moving air: from low-slung wedge supercars and rear-wing racers to boxy castings and lifted trucks. Operating in a pull-through layout to keep fan swirl out of the test zone, it pairs a 1 ft × 1 ft drinking-straw honeycomb inlet with a straight-walled 15 in converging section that accelerates airflow into a 4.75 × 4.75 in, 16 in-long test tube driven by a variable-speed 120 mm AC axial muffin fan.",
  status: "in-development",
  role: "Solo Designer & Builder",
  timeline: "December 2026 — Ongoing",
  categories: ["Aerospace Engineering", "Aerodynamics", "Prototyping"],
  tags: [
    "Wind Tunnel",
    "Hot Wheels Aero",
    "Fluid Dynamics",
    "Subsonic Flow",
    "Wood Fabrication",
  ],
  technologies: [
    "Open-Return Pull-Through Architecture",
    "Straw Honeycomb Flow Straightener",
    "Straight-Walled 6.38:1 Contraction",
    "Wood Frame Fabrication",
    "120mm AC Axial Muffin Fan (Variable Speed)",
  ],
  skills: ["AERODYNAMICS", "FLUID DYNAMICS", "WOODWORKING", "PROTOTYPING"],
  featured: true,
  thumbnail: {
    type: "image",
    src: "/projects/wind-tunnel/honeycomb-inlet.jpg",
    alt: "Drinking-straw honeycomb flow-straightening pattern inside the 12×12 inch wooden wind tunnel inlet frame",
    aspectRatio: "4/5",
    objectFit: "contain",
    caption:
      "1 ft × 1 ft drinking-straw honeycomb inlet framed with plywood, metal corner L-brackets, and perimeter sealant (temporary thumbnail until final build photo).",
  },
  heroMedia: {
    type: "image",
    src: "/projects/wind-tunnel/test-tube.jpg",
    alt: "Wooden 4.75×4.75 inch by 16 inch long wind tunnel test section tube with aft-mounted 120 mm axial muffin fan",
    aspectRatio: "4/5",
    objectFit: "contain",
    caption:
      "The 16 in-long (4.75 × 4.75 in internal cross-section) plywood test tube during glue-up, showing the snug-fit 120 mm AC axial muffin fan mounted at the exhaust end.",
  },
  gallery: [
    {
      type: "image",
      src: "/projects/wind-tunnel/honeycomb-inlet.jpg",
      alt: "Close-up of the drinking-straw honeycomb flow straightener inside the 12×12 inch wooden inlet",
      aspectRatio: "4/5",
      objectFit: "contain",
      caption:
        "Straw honeycomb flow straightener packed inside the reinforced, perimeter-sealed 12 × 12 in wooden inlet frame.",
    },
    {
      type: "image",
      src: "/projects/wind-tunnel/test-tube.jpg",
      alt: "16 inch long 4.75×4.75 inch wooden wind tunnel test section tube with 120 mm axial muffin fan",
      aspectRatio: "4/5",
      objectFit: "contain",
      caption:
        "16 in wooden test section tube with the 120 mm (4.72 in) Easy Cloud axial muffin fan seated directly inside the 4.75 × 4.75 in opening.",
    },
    {
      type: "image",
      src: null,
      alt: "Straight-walled 15 inch wooden converging section transitioning from 12×12 in to 4.75×4.75 in",
      aspectRatio: "16/9",
      objectFit: "contain",
      placeholderLabel: "AWAITING PHOTO: 15 IN CONVERGING SECTION",
      caption: "Straight-walled wooden contraction cone transitioning 144 in² down to 22.56 in² over 15 in.",
    },
    {
      type: "image",
      src: null,
      alt: "Completed benchtop wind tunnel assembly ready for Hot Wheels testing",
      aspectRatio: "16/9",
      objectFit: "contain",
      placeholderLabel: "AWAITING PHOTO: FULL ASSEMBLED TUNNEL",
      caption: "Future photo of the joined inlet, contraction cone, test tube, and variable-speed controller.",
    },
  ],
  sections: [
    {
      id: "objective",
      heading: "01 // OBJECTIVE & DESIGN INTENT",
      body: "What started as a simple question—how much do the wild body shapes on Hot Wheels cars actually matter in moving air?—turned into a hands-on aerodynamics build. The goal is to test and compare 1:64 scale die-cast cars side by side, looking at how wedge fronts, spoilers, splitters, boxy silhouettes, and widebody profiles behave inside a controlled airflow.\n\nInstead of outsourcing parts or leaning on complex tooling, the entire tunnel is fabricated directly from wood and everyday materials using an open-return, pull-through architecture: ambient air enters through a large straw-honeycomb inlet, accelerates down a straight-walled converging section, passes through the 16 in test tube, and exits through a downstream 120 mm AC axial fan so blade swirl stays out of the working section.",
    },
    {
      id: "architecture-geometry",
      heading: "02 // TUNNEL ARCHITECTURE & GEOMETRY",
      body: "Even for a tabletop wood build, duct proportions dictate flow quality. Stepping a 1 ft × 1 ft inlet down to a 4.75 × 4.75 in test section gives an area contraction ratio of 6.38:1—right inside the classic 6:1 to 9:1 range recommended for low-speed subsonic wind tunnels to dampen velocity non-uniformities and steady the airflow before it hits the car. The 4.75 in square test section was sized specifically around the 120 mm (~4.72 in) axial fan housing for a tight, low-leakage press fit.\n\nNote: Ideal velocity magnification assumes incompressible, lossless flow and reflects the geometry alone.",
      callouts: [
        {
          title: "Contraction Ratio",
          badge: "6.38 : 1",
          description:
            "144.0 in² inlet stepped down to 22.56 in² test section, right in the classic subsonic wind tunnel sweet spot.",
        },
        {
          title: "Wall Geometry",
          badge: "STRAIGHT-WALLED",
          description:
            "Linear 15 in wooden taper with a 13.6° half-angle (27.2° included) for straightforward flat-panel fabrication.",
        },
        {
          title: "Pull-Through Drive",
          badge: "120 MM AC FAN",
          description:
            "Variable-speed 110–220V axial muffin fan seated inside the aft exit, keeping blade swirl out of the test zone.",
        },
      ],
      table: {
        headers: ["Parameter", "Specification", "Notes"],
        rows: [
          ["Tunnel Type", "Open-return, suction (pull-through)", "Fan positioned downstream of test section"],
          ["Primary Material", "Plywood & drinking straws", "Hand-built frame with L-brackets & perimeter sealant"],
          ["Inlet Cross-Section", "12 in × 12 in (1 ft × 1 ft)", "Area: 144.0 in² (0.0929 m²)"],
          ["Inlet Conditioning", "Drinking-straw honeycomb", "Breaks up cross-flow swirl & large eddies"],
          ["Contraction Length", "15 in (horizontal)", "Straight-walled transition: 12 × 12 in → 4.75 × 4.75 in"],
          ["Wall Taper Angle", "13.6° half-angle (27.2° included)", "3.625 in linear step per side"],
          ["Area Contraction Ratio", "6.38 : 1", "Ideal velocity gain V₂/V₁ ≈ 6.38× (lossless)"],
          ["Test Section Cross-Section", "4.75 in × 4.75 in", "Area: 22.56 in² (0.0146 m²); Dh = 4.75 in"],
          ["Test Section Length", "16 in", "Sized for 1:64 scale Hot Wheels cars"],
          ["Drive Mechanism", "120 mm AC Axial Muffin Fan", "110V/120V/220V AC plug, variable speed controller"],
        ],
        caption:
          "Baseline geometric, material, and drive layout. Exact measured fan speed/airflow figures to be added once assembly is complete.",
      },
    },
    {
      id: "inlet-honeycomb",
      heading: "03 // INLET FLOW STRAIGHTENING (STRAW HONEYCOMB)",
      body: "Room air pulled straight into a duct carries random drafts, rotation, and uneven pockets that can skew results. Packing the 1 ft × 1 ft plywood inlet frame—reinforced with metal corner L-brackets and sealed around the perimeter—with tightly aligned drinking straws creates a lightweight honeycomb grid that forces incoming air into parallel channels, shearing out lateral swirl and large eddies before the flow accelerates.\n\nBecause the straw array sits upstream in the widest, slowest section of the tunnel (144 in²), pressure drop stays low while delivering cleaner airflow to the contraction cone.",
      media: [
        {
          type: "image",
          src: "/projects/wind-tunnel/honeycomb-inlet.jpg",
          alt: "Drinking-straw honeycomb pattern inside the 12×12 inch plywood inlet frame",
          aspectRatio: "4/5",
          objectFit: "contain",
          caption:
            "Completed 12 × 12 in straw honeycomb inlet module framed with plywood, metal L-brackets, and perimeter caulk sealant to eliminate bypass gaps.",
        },
      ],
    },
    {
      id: "contraction-test-section",
      heading: "04 // CONTRACTION CONE & 16 IN TEST SECTION",
      body: "Downstream of the straw inlet, the straight-walled wooden contraction narrows linearly from 12 × 12 in to 4.75 × 4.75 in over 15 inches of horizontal run (3.625 in taper per side, ~13.6° half-angle). By continuity, squeezing the cross-section by 6.38× accelerates the airflow and helps flatten out velocity variations across the core.\n\nFrom there, air enters the 16 in-long plywood test tube (4.75 × 4.75 in internal cross-section, hydraulic diameter Dh = 4.75 in). That square profile comfortably accommodates 1:64 scale Hot Wheels castings while matching the 120 mm (4.72 in) axial fan frame at the exit with minimal clearance.",
      media: [
        {
          type: "image",
          src: "/projects/wind-tunnel/test-tube.jpg",
          alt: "Plywood 4.75×4.75 inch by 16 inch test section tube with 120 mm axial muffin fan installed",
          aspectRatio: "4/5",
          objectFit: "contain",
          caption:
            "Plywood 16 in test tube under clamping pressure during wood-glue assembly, with the 120 mm axial muffin fan fitted into the aft end.",
        },
        {
          type: "image",
          src: null,
          alt: "Straight-walled 15 inch wooden converging contraction section",
          aspectRatio: "4/5",
          objectFit: "contain",
          placeholderLabel: "AWAITING PHOTO: 15 IN CONVERGING SECTION",
          caption:
            "Build photo slot for the straight-walled 15 in wooden converging section.",
        },
      ],
    },
    {
      id: "drive-next-steps",
      heading: "05 // 120 MM AXIAL FAN DRIVE & NEXT STEPS",
      body: "Propulsion is handled by a 120 mm (4.72 in) AC axial muffin fan (110V/120V/220V wall-plug powered) paired with an inline variable speed controller, allowing smooth adjustment of airflow speed during testing. Seated directly inside the aft opening of the 16 in test tube, the fan pulls air continuously through the full tunnel assembly.\n\nUpcoming Build Milestones:\n• Complete and seal the 15 in straight-walled wooden converging section between inlet and test tube.\n• Join and seal all three tunnel sections to eliminate edge leaks.\n• Run initial Hot Wheels body-shape comparisons across variable fan speeds.\n• Replace the temporary inlet thumbnail with a photo of the completed tunnel.",
      callouts: [
        {
          title: "Phase 1 — Inlet & Tube",
          badge: "BUILT",
          description: "Straw honeycomb inlet, 16 in plywood test tube, and 120 mm fan fitment are built and photographed.",
        },
        {
          title: "Phase 2 — Contraction & Assembly",
          badge: "IN PROGRESS",
          description: "Fabricate the 15 in straight-walled converging section and seal the joined tunnel assembly.",
        },
        {
          title: "Phase 3 — Hot Wheels Runs",
          badge: "UPCOMING",
          description: "Test 1:64 scale Hot Wheels castings with the variable-speed AC fan and capture final build photos.",
        },
      ],
    },
  ],
  seo: {
    title: "Subsonic Open-Return Benchtop Wind Tunnel — Thomas Joseph Portfolio",
    description:
      "In-progress wooden benchtop wind tunnel built by Thomas Joseph to test Hot Wheels cars—12×12 in straw honeycomb inlet, 15 in straight-walled contraction (6.38:1), 4.75×4.75×16 in test tube, and variable-speed 120 mm AC axial muffin fan.",
  },
};
