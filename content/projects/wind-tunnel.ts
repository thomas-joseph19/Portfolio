import { Project } from "./_schema";

export const windTunnelProject: Project = {
  slug: "wind-tunnel",
  title: "Subsonic Open-Return Benchtop Wind Tunnel",
  shortDescription:
    "Hand-built wooden benchtop wind tunnel with a 12×12 in straw honeycomb inlet, 6.25:1 contraction into a 4.8×4.8 in test section, variable-speed 120 mm AC axial fan, and Arduino pressure-transducer drag testing across a golf ball, Hot Wheels car, and 3×4×1 in speaker.",
  fullOverview:
    "Designed and built to turn aerodynamic intuition into direct experimental measurements, this open-return benchtop subsonic wind tunnel compares how real everyday shapes behave in steady low-speed airflow at 2.50 m/s. A 12 × 12 in drinking-straw honeycomb inlet conditions incoming room air before a 6.25:1 converging contraction accelerates it into a 4.8 × 4.8 in wooden test section driven by a downstream, variable-speed 120 mm AC axial fan. Pressure readings collected through an Arduino-read pressure transducer were used to compare measured drag across three test objects of widely different shape and blockage: a golf ball, a 1:64 scale Hot Wheels car, and a 3 × 4 × 1 in speaker.",
  status: "testing",
  role: "Solo Designer & Builder",
  timeline: "December 2026",
  categories: ["Aerospace Engineering", "Aerodynamics", "Prototyping"],
  tags: [
    "Wind Tunnel",
    "Drag Testing",
    "Arduino",
    "Fluid Dynamics",
    "Subsonic Flow",
    "Wood Fabrication",
  ],
  technologies: [
    "Open-Return Pull-Through Architecture",
    "Straw Honeycomb Flow Straightener",
    "6.25:1 Area Contraction",
    "120mm AC Axial Fan (Variable Speed)",
    "Arduino Pressure-Transducer Readout",
  ],
  skills: ["AERODYNAMICS", "FLUID DYNAMICS", "EXPERIMENT DESIGN", "DATA ANALYSIS"],
  featured: true,
  thumbnail: {
    type: "image",
    src: "/projects/wind-tunnel/honeycomb-inlet.jpg",
    alt: "Drinking-straw honeycomb flow straightener inside the 12×12 inch wooden wind tunnel inlet frame",
    aspectRatio: "4/5",
    objectFit: "contain",
    caption:
      "12 × 12 in drinking-straw honeycomb inlet framed with plywood, metal corner L-brackets, and perimeter sealant.",
  },
  heroMedia: {
    type: "image",
    src: "/projects/wind-tunnel/test-tube.jpg",
    alt: "Wooden 4.8×4.8 inch wind tunnel test section tube with aft-mounted 120 mm AC axial fan",
    aspectRatio: "4/5",
    objectFit: "contain",
    caption:
      "Wooden test section tube during assembly, showing the aft-mounted 120 mm AC axial fan in pull-through configuration.",
  },
  gallery: [],
  sections: [
    {
      id: "build-description",
      heading: "01 // BUILD DESCRIPTION & CHRONOLOGICAL GALLERY",
      body: "The tunnel is built from plywood and drinking straws in an open-return, pull-through layout so the fan sits downstream of the test zone rather than pushing blade swirl directly onto the test objects. Incoming ambient air passes through a 12 × 12 in (144.0 in²) drinking-straw honeycomb inlet that breaks up lateral swirl and large room eddies, accelerates through a straight-walled contraction into a 4.8 × 4.8 in (23.04 in²) test section—an exact 6.25:1 area contraction—and exits through a 120 mm (~4.72 in) AC axial muffin fan fitted with an inline variable speed controller.\n\nBelow is the chronological build gallery. Two build photos are currently uploaded; remaining stages are reserved for your upcoming build pictures (no stock or AI stand-ins).",
      callouts: [
        {
          title: "Contraction Ratio",
          badge: "6.25 : 1",
          description:
            "12 × 12 in inlet (144.0 in²) stepping down to a 4.8 × 4.8 in test section (23.04 in²) for steady flow acceleration.",
        },
        {
          title: "Pull-Through Drive",
          badge: "120 MM AC FAN",
          description:
            "Variable-speed 110–220V axial muffin fan mounted downstream to keep blade swirl out of the working section.",
        },
        {
          title: "Data Acquisition",
          badge: "ARDUINO + 10 HZ",
          description:
            "Pressure transducer [MODEL TBD] read by an Arduino, logging 5 drag readings per test object at 2.50 m/s.",
        },
      ],
      table: {
        headers: ["Parameter", "Specification", "Notes"],
        rows: [
          ["Tunnel Architecture", "Open-return, suction (pull-through)", "Fan mounted downstream of test section"],
          ["Construction", "Plywood frame & drinking straws", "Corner L-brackets, wood glue & perimeter sealant"],
          ["Inlet Cross-Section", "12 in × 12 in (144.0 in² / 0.0929 m²)", "Drinking-straw honeycomb flow straightener"],
          ["Contraction Section", "Straight-walled, 6.25:1 area ratio", "15 in horizontal run (~13.5° half-angle)"],
          ["Test Section", "4.8 in × 4.8 in (23.04 in² / 0.0149 m²)", "16 in nominal tube length; Dh = 4.8 in"],
          ["Fan Drive", "120 mm AC axial muffin fan", "110V/120V/220V wall plug, variable speed controller"],
          ["Pressure Transducer", "[MODEL TBD]", "Read by Arduino microcontroller"],
          ["Probe Type & Location", "[e.g., Pitot-static tube, position TBD]", "Awaiting confirmation"],
        ],
        caption:
          "Tunnel geometry and instrumentation summary. Bracketed fields are placeholders awaiting exact hardware details.",
      },
      media: [
        {
          type: "image",
          src: "/projects/wind-tunnel/honeycomb-inlet.jpg",
          alt: "Build step 1: 12×12 inch plywood inlet frame packed with drinking straws",
          aspectRatio: "4/5",
          objectFit: "contain",
          caption:
            "01 // Inlet Frame & Straw Honeycomb — 12 × 12 in plywood frame packed with drinking straws, reinforced with L-brackets, and perimeter-sealed.",
        },
        {
          type: "image",
          src: null,
          alt: "Build step 2: Straight-walled wooden converging contraction section",
          aspectRatio: "4/5",
          objectFit: "contain",
          placeholderLabel: "AWAITING BUILD PHOTO 02: CONTRACTION",
          caption:
            "02 // Contraction Section — Straight-walled wooden transition narrowing 12 × 12 in down to 4.8 × 4.8 in (6.25:1 area ratio).",
        },
        {
          type: "image",
          src: "/projects/wind-tunnel/test-tube.jpg",
          alt: "Build step 3: Wooden 4.8×4.8 inch test section tube with 120 mm AC axial fan",
          aspectRatio: "4/5",
          objectFit: "contain",
          caption:
            "03 // Test Section & Fan Fitment — Glued plywood test tube with the 120 mm AC axial muffin fan seated in the aft exhaust end.",
        },
        {
          type: "image",
          src: null,
          alt: "Build step 4: Completed wind tunnel assembly with Arduino and pressure transducer",
          aspectRatio: "4/5",
          objectFit: "contain",
          placeholderLabel: "AWAITING BUILD PHOTO 04: FULL ASSEMBLY",
          caption:
            "04 // Full Assembly & Instrumentation — Joined inlet, contraction, test section, variable-speed fan controller, and Arduino readout.",
        },
      ],
    },
    {
      id: "test-method",
      heading: "02 // TEST METHOD & INSTRUMENTATION",
      body: "Each test object was mounted inside the 4.8 × 4.8 in test section and evaluated at a reported air velocity of 2.50 m/s with readings logged at 10 Hz through the Arduino pressure-transducer setup. Five readings were recorded per object and averaged for comparison.\n\nTest Objects:\n• Golf Ball — low-frontal-area spherical reference object\n• Hot Wheels Car — 1:64 scale streamlined die-cast car\n• Speaker — 3 × 4 × 1 in rectangular box oriented with its 3 × 4 in face perpendicular to the flow",
      table: {
        headers: ["Method Parameter", "Value / Status"],
        rows: [
          ["Pressure Transducer Model", "[MODEL TBD]"],
          ["Probe Type & Location", "[e.g., Pitot-static tube, axial/radial position TBD]"],
          ["Air Velocity", "2.50 m/s (reported test setpoint)"],
          ["Sampling Rate", "10 Hz"],
          ["Readings Logged per Object", "5 readings"],
          ["Zeroing / Tare Procedure", "[ZEROING PROCEDURE TBD]"],
          ["Fan Controller Setting", "[FAN SETTING TBD]"],
          ["Total Sampling Duration", "[DURATION TBD — 5 contiguous samples at 10 Hz = 0.5 s]"],
          ["Number of Trials / Repeats", "[NUMBER OF TRIALS TBD — 1 set of 5 readings provided]"],
        ],
        caption:
          "Experimental protocol summary. Placeholder entries will be updated once hardware and procedural details are supplied.",
      },
    },
    {
      id: "measured-results",
      heading: "03 // MEASURED DRAG RESULTS & OBJECT COMPARISON",
      body: "All values below come directly from the raw Arduino output logs at 2.50 m/s and 10 Hz (no smoothing, filtering, or invented points). The summary table reports both the unrounded exact mean of the 5 readings and the system-printed average, alongside the sample standard deviation (s, n − 1 denominator) and coefficient of variation (CV = s / mean).\n\nScroll below the chart to view each object's wind-tunnel photo slot directly next to its individual readings.",
      table: {
        headers: [
          "Test Object",
          "R1 (N)",
          "R2 (N)",
          "R3 (N)",
          "R4 (N)",
          "R5 (N)",
          "Mean (N)",
          "Reported Avg (N)",
          "Sample SD s (N)",
          "CV (%)",
        ],
        rows: [
          [
            "Golf Ball",
            "0.0025",
            "0.0028",
            "0.0026",
            "0.0027",
            "0.0028",
            "0.00268",
            "0.0027",
            "0.00013",
            "4.87%",
          ],
          [
            "Hot Wheels Car",
            "0.0065",
            "0.0069",
            "0.0067",
            "0.0068",
            "0.0070",
            "0.00678",
            "0.0068",
            "0.00019",
            "2.84%",
          ],
          [
            "Speaker (3×4 in face)",
            "0.0328",
            "0.0335",
            "0.0341",
            "0.0330",
            "0.0336",
            "0.03340",
            "0.0334",
            "0.00051",
            "1.54%",
          ],
        ],
        caption:
          "Raw drag force readings at 2.50 m/s, 10 Hz (n = 5 per object). Sample SD computed with Bessel's correction (n − 1).",
      },
      barChart: {
        title: "Mean Measured Drag Force at 2.50 m/s (with ±1 Sample SD)",
        yAxisLabel: "DRAG FORCE (N)",
        unit: "N",
        decimals: 4,
        maxValue: 0.04,
        errorLabel: "±1 SAMPLE SD (s)",
        data: [
          {
            label: "Golf Ball",
            value: 0.00268,
            error: 0.00013,
            subtitle: "s = 0.00013 N (4.9% CV)",
          },
          {
            label: "Hot Wheels Car",
            value: 0.00678,
            error: 0.00019,
            subtitle: "s = 0.00019 N (2.8% CV)",
          },
          {
            label: "Speaker",
            value: 0.0334,
            error: 0.00051,
            subtitle: "52.1% blockage | s = 0.00051 N",
            highlight: true,
          },
        ],
        caption:
          "Exact means plotted from the 5 raw readings per object. Speaker bar is highlighted to flag severe 52.1% solid blockage inside the 4.8 × 4.8 in test section.",
      },
      resultCards: [
        {
          id: "golf-ball",
          title: "Golf Ball",
          subtitle: "Spherical reference object • 2.50 m/s, 10 Hz",
          badge: "LOWEST DRAG",
          media: {
            type: "image",
            src: null,
            alt: "Golf ball mounted inside the 4.8×4.8 inch wind tunnel test section",
            aspectRatio: "4/3",
            objectFit: "contain",
            placeholderLabel: "AWAITING PHOTO: GOLF BALL IN TUNNEL",
            caption: "Upload photo of the golf ball mounted inside the test section.",
          },
          readings: ["0.0025 N", "0.0028 N", "0.0026 N", "0.0027 N", "0.0028 N"],
          stats: [
            { label: "Mean", value: "0.00268 N" },
            { label: "Reported Avg", value: "0.0027 N" },
            { label: "Sample SD (s)", value: "0.00013 N" },
            { label: "Range / CV", value: "0.0003 N / 4.87%" },
          ],
          note: "Smallest signal (~0.27 gf). Assuming a standard 1.68 in diameter, solid blockage is ~9.6%—right near typical 10% upper wind tunnel guidelines.",
        },
        {
          id: "hot-wheels-car",
          title: "Hot Wheels Car",
          subtitle: "1:64 scale die-cast car • 2.50 m/s, 10 Hz",
          badge: "2.53× GOLF BALL",
          media: {
            type: "image",
            src: null,
            alt: "Hot Wheels car inside the 4.8×4.8 inch wind tunnel test section",
            aspectRatio: "4/3",
            objectFit: "contain",
            placeholderLabel: "AWAITING PHOTO: HOT WHEELS IN TUNNEL",
            caption: "Upload photo of the Hot Wheels car inside the test section.",
          },
          readings: ["0.0065 N", "0.0069 N", "0.0067 N", "0.0068 N", "0.0070 N"],
          stats: [
            { label: "Mean", value: "0.00678 N" },
            { label: "Reported Avg", value: "0.0068 N" },
            { label: "Sample SD (s)", value: "0.00019 N" },
            { label: "Range / CV", value: "0.0005 N / 2.84%" },
          ],
          note: "2.53× higher drag than the golf ball. Exact frontal area is pending measurement, so blockage ratio and Cd cannot yet be isolated from raw force.",
        },
        {
          id: "speaker",
          title: "Speaker (3 × 4 × 1 in)",
          subtitle: "3 × 4 in flat face perpendicular to flow • 2.50 m/s, 10 Hz",
          badge: "52.1% BLOCKAGE",
          badgeVariant: "warning",
          media: {
            type: "image",
            src: null,
            alt: "3×4×1 inch speaker inside the 4.8×4.8 inch wind tunnel test section",
            aspectRatio: "4/3",
            objectFit: "contain",
            placeholderLabel: "AWAITING PHOTO: SPEAKER IN TUNNEL",
            caption: "Upload photo of the 3 × 4 × 1 in speaker inside the test section.",
          },
          readings: ["0.0328 N", "0.0335 N", "0.0341 N", "0.0330 N", "0.0336 N"],
          stats: [
            { label: "Mean", value: "0.03340 N" },
            { label: "Reported Avg", value: "0.0334 N" },
            { label: "Sample SD (s)", value: "0.00051 N" },
            { label: "Range / CV", value: "0.0013 N / 1.54%" },
          ],
          note: "12.46× the golf ball and 4.93× the Hot Wheels car. Occupying 12.0 in² of the 23.04 in² duct (52.1%), this reading is heavily affected by wall blockage and cannot be treated as free-stream drag.",
        },
      ],
    },
    {
      id: "discussion",
      heading: "04 // DISCUSSION: READINGS, BLOCKAGE & ERROR SOURCES",
      body: "1. What the Readings Show\nThe measured drag increases cleanly across the three geometries: the golf ball averages 0.00268 N (reported 0.0027 N), the Hot Wheels car averages 0.00678 N (2.53× higher than the golf ball), and the 3 × 4 in speaker face averages 0.03340 N (12.46× the golf ball, 4.93× the Hot Wheels car). Because total drag scales as Fd = ½ ρ V² Cd A, raw force combines both aerodynamic efficiency (Cd) and frontal area (A)—so a lower-Cd silhouette can still generate more total drag than a smaller sphere if its exposed area or mounting/wheel interference is larger.\n\nNotice also the spread behavior: absolute standard deviation rises with force (0.00013 → 0.00019 → 0.00051 N), consistent with larger unsteady wake fluctuations behind blunter bodies, while relative spread (CV) falls sharply (4.87% → 2.84% → 1.54%) because fixed low-end measurement noise makes up a larger share of the tiny golf ball signal.\n\n2. Solid Blockage Effects (Especially the Speaker)\nStandard low-speed wind tunnel practice aims to keep solid blockage (A_object / A_test) below 5–10% so tunnel walls do not squeeze the streamlines around the model. Inside a 4.8 × 4.8 in duct (23.04 in²), the speaker's 3 × 4 in face presents 12.0 in² to the flow—52.1% blockage. That leaves only 11.04 in² of bypass gap around the box (just 0.40 in per side on the 4 in dimension and 0.90 in per side on the 3 in dimension if centered). By continuity, if volumetric flow stayed constant, air squeezing past the speaker would accelerate from 2.50 m/s to ~5.22 m/s (a 2.09× jump). In practice, a small 120 mm axial fan also loses flow rate as backpressure climbs, so both the local velocity profile and upstream pressure field are heavily distorted. As a result, the speaker's 0.0334 N reading reflects a choked, wall-constrained duct flow rather than an open-air drag value. For reference, assuming a standard 1.68 in diameter USGA golf ball gives ~2.22 in² frontal area (~9.6% blockage)—already at the upper edge of typical 10% guidelines.\n\n3. Sensor Resolution & Other Error Sources\n• Low-force resolution & quantization: Output readings are reported to 0.0001 N (~0.01 grams-force). The golf ball mean is only ~0.0027 N (~0.27 gf) with a total spread of 0.0003 N—just 3 least-significant digits—meaning sensor noise floor and ADC quantization represent a significant fraction of the signal.\n• Small sample window: Five samples logged at 10 Hz represent only 0.5 s if contiguous (exact trial duration pending), which is short compared to low-frequency wake shedding and room-draft fluctuations.\n• Pressure-to-drag calibration: Using a pressure transducer [model TBD] with an Arduino introduces sensitivity to zero-offset drift, probe alignment, tubing leaks, and the exact model/calibration equation converting differential pressure into force (N).\n• Flow uniformity & fan coupling: Hand-built plywood seams, straw-inlet imperfections, straight-walled contraction separation near corners, and structural fan vibration can all bias readings.\n• Mounting & boundary-layer effects: Any sting, bracket, or floor contact adds tare drag and immerses low objects like the Hot Wheels car inside the tunnel wall's boundary layer rather than uniform core flow.",
      callouts: [
        {
          title: "Speaker Solid Blockage",
          badge: "52.1% (SEVERE)",
          description:
            "12.0 in² out of 23.04 in² test section. Leaves only 0.40 in / 0.90 in wall clearance if centered; ideal bypass speed jumps ~2.09×.",
        },
        {
          title: "Dynamic Pressure (2.50 m/s)",
          badge: "3.83 Pa",
          description:
            "At ρ = 1.225 kg/m³ and V = 2.50 m/s, q = ½ρV² is only 3.83 Pa—making low-force sensing highly sensitive to drift and noise.",
        },
        {
          title: "Noise Floor vs. Signal",
          badge: "CV: 4.87% → 1.54%",
          description:
            "Golf ball spread (0.0003 N) is only 3 display increments (0.0001 N step), whereas absolute SD is highest on the bluff speaker.",
        },
      ],
      table: {
        headers: ["Test Object", "Frontal Area", "Blockage (%)", "Clearance Notes", "Free-Stream Validity"],
        rows: [
          [
            "Golf Ball (1.68 in Ø assumed)",
            "~2.22 in²",
            "~9.6%",
            "~1.56 in gap per side (centered)",
            "Borderline (near 10% limit)",
          ],
          [
            "Hot Wheels Car",
            "[TBD — unmeasured]",
            "[TBD]",
            "Floor/mount boundary layer applies",
            "Needs frontal area & mount note",
          ],
          [
            "Speaker (3 × 4 in face)",
            "12.00 in²",
            "52.1%",
            "0.40 in & 0.90 in wall gaps (centered)",
            "Severely distorted by blockage",
          ],
        ],
        caption:
          "Blockage calculated against the 4.8 × 4.8 in (23.04 in²) test section. Golf ball uses regulation 1.68 in diameter as an explicit reference assumption; Hot Wheels frontal area is not yet measured.",
      },
    },
  ],
  seo: {
    title: "Subsonic Open-Return Benchtop Wind Tunnel — Thomas Joseph Portfolio",
    description:
      "Wooden benchtop wind tunnel designed and built by Thomas Joseph (12×12 in inlet, 4.8×4.8 in test section, 6.25:1 contraction, 120 mm AC axial fan) with Arduino pressure-transducer drag testing on a golf ball, Hot Wheels car, and 3×4×1 in speaker.",
  },
};
