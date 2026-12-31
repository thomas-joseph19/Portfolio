import { Project } from "./_schema";

export const windTunnelProject: Project = {
  slug: "wind-tunnel",
  title: "Subsonic Open-Return Benchtop Wind Tunnel",
  shortDescription:
    "Hand-built wooden benchtop wind tunnel with a 12×12 in straw honeycomb inlet, 6.25:1 straight-walled contraction into a 4.8×4.8 in clear-windowed test section, variable-speed 120 mm AC axial fan, and under-deck 10 kg load cell + HX711 Arduino drag testing across a golf ball, Hot Wheels car, and 3×4×1 in speaker.",
  fullOverview:
    "Designed and built to turn aerodynamic intuition into direct experimental measurements, this open-return benchtop subsonic wind tunnel compares how real everyday shapes behave in steady low-speed airflow at 2.50 m/s. A 12 × 12 in drinking-straw honeycomb inlet conditions incoming room air before a 6.25:1 converging contraction accelerates it into a raised 4.8 × 4.8 in plywood test section with a clear viewing window, driven by a downstream, variable-speed 120 mm AC axial fan. A 10 kg strain-gauge load cell paired with an HX711 24-bit ADC is specifically and strategically positioned underneath the wind tunnel—out of the airstream—so it cannot be pushed back by any force other than the wind resistance felt by the test object. Logged at 10 Hz through an Arduino, the readings compare measured drag across three objects of widely different shape and blockage: a golf ball, a 1:64 scale Hot Wheels car, and a 3 × 4 × 1 in speaker.",
  status: "completed",
  role: "Solo Designer & Builder",
  timeline: "December 2026",
  categories: ["Aerospace Engineering", "Aerodynamics", "Prototyping"],
  tags: [
    "Wind Tunnel",
    "Drag Testing",
    "Arduino",
    "HX711 Load Cell",
    "Fluid Dynamics",
    "Subsonic Flow",
    "Wood Fabrication",
  ],
  technologies: [
    "Open-Return Pull-Through Architecture",
    "Straw Honeycomb Flow Straightener",
    "6.25:1 Area Contraction",
    "120mm AC Axial Fan (Variable Speed)",
    "ShangHJ 10 kg Load Cell + HX711 ADC",
    "Arduino Microcontroller",
  ],
  skills: ["AERODYNAMICS", "FLUID DYNAMICS", "EXPERIMENT DESIGN", "DATA ANALYSIS"],
  featured: true,
  thumbnail: {
    type: "image",
    src: "/projects/wind-tunnel/build-full-side.jpg",
    alt: "Side profile of the completed benchtop wind tunnel assembly showing honeycomb inlet, taped contraction cone, and raised wooden test section",
    aspectRatio: "16/9",
    objectFit: "contain",
    caption:
      "Completed benchtop open-return wind tunnel showing the 12 × 12 in straw honeycomb inlet, 6.25:1 contraction section, and raised test chamber.",
  },
  heroMedia: {
    type: "image",
    src: "/projects/wind-tunnel/build-full-side.jpg",
    alt: "Full side profile of the completed benchtop wind tunnel",
    aspectRatio: "16/9",
    objectFit: "contain",
    caption:
      "Full benchtop wind tunnel assembly: straw honeycomb inlet (right), cardboard and painter's tape 6.25:1 contraction section (center), and raised wooden test section with clear viewing panel and aft 120 mm AC axial fan (left).",
  },
  gallery: [],
  sections: [
    {
      id: "build-description",
      heading: "01 // BUILD DESCRIPTION & CHRONOLOGICAL GALLERY",
      body: "The tunnel uses an open-return, pull-through layout so the fan sits downstream of the test zone rather than pushing blade swirl directly onto the test objects. Incoming ambient air enters through a 12 × 12 in (144.0 in²) drinking-straw honeycomb framed in plywood with metal L-brackets and perimeter sealant, passes through a straight-walled cardboard contraction sealed with blue painter's tape (an exact 6.25:1 area contraction), and flows into a raised 4.8 × 4.8 in (23.04 in²) plywood test section with a clear side viewing window. At the aft exit sits a 120 mm (~4.72 in) AC axial muffin fan with an inline variable speed controller.\n\nCrucially, the test section sits elevated on wooden support legs to create clearance underneath the tunnel floor, where the 10 kg strain-gauge load cell and HX711 module are strategically housed out of the direct airflow so only the aerodynamic drag force transmitted from the test object acts on the sensor.",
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
          title: "Strategic Sensor Mount",
          badge: "10 KG LOAD CELL",
          description:
            "ShangHJ 10 kg load cell + HX711 mounted beneath the raised test section—isolated so only the object's wind resistance acts on it.",
        },
      ],
      table: {
        headers: ["Parameter", "Specification", "Notes"],
        rows: [
          ["Tunnel Architecture", "Open-return, suction (pull-through)", "Fan mounted downstream of test section"],
          ["Inlet Cross-Section", "12 in × 12 in (144.0 in² / 0.0929 m²)", "Plywood frame, L-brackets, sealed drinking-straw honeycomb"],
          ["Contraction Section", "Straight-walled, 6.25:1 area ratio", "Cardboard sealed with blue painter's tape (~15 in run)"],
          ["Test Section", "4.8 in × 4.8 in (23.04 in² / 0.0149 m²)", "Raised plywood duct with clear side viewing panel; Dh = 4.8 in"],
          ["Fan Drive", "120 mm AC axial muffin fan", "110V/120V/220V wall plug, variable speed controller"],
          ["Force Sensor", "ShangHJ 10 kg Load Cell + HX711 ADC", "24-bit ADC, strategically placed underneath the wind tunnel"],
          ["Velocity Measurement", "Estimated from fan rating / test-section area", "Nominal estimated airspeed: 2.50 m/s (unmeasured)"],
        ],
        caption:
          "Tunnel geometry, materials, and instrumentation summary.",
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
          src: "/projects/wind-tunnel/test-tube.jpg",
          alt: "Build step 2: Wooden 4.8×4.8 inch test section tube with 120 mm AC axial fan",
          aspectRatio: "4/5",
          objectFit: "contain",
          caption:
            "02 // Test Section & Fan Fitment — Plywood test tube during glue-up with the 120 mm AC axial muffin fan seated inside the aft exit.",
        },
        {
          type: "image",
          src: "/projects/wind-tunnel/build-inlet-taping.jpg",
          alt: "Build step 3: Sealed straw honeycomb inlet being taped to the contraction section",
          aspectRatio: "16/9",
          objectFit: "contain",
          caption:
            "03 // Inlet Prep & Taping — Sealed straw honeycomb inlet prepped with blue painter's tape for integration onto the converging duct.",
        },
        {
          type: "image",
          src: "/projects/wind-tunnel/build-full-rear.jpg",
          alt: "Build step 4: Rear three-quarter view of the assembled wind tunnel",
          aspectRatio: "16/9",
          objectFit: "contain",
          caption:
            "04 // Assembled Tunnel (Rear 3/4 View) — Aft 120 mm Easy Cloud fan, clear side viewing window, raised support legs creating under-deck clearance, and taped contraction cone.",
        },
        {
          type: "image",
          src: "/projects/wind-tunnel/build-full-side.jpg",
          alt: "Build step 5: Side profile view of the full benchtop wind tunnel",
          aspectRatio: "16/9",
          objectFit: "contain",
          caption:
            "05 // Assembled Tunnel (Side Profile) — Complete airflow path from honeycomb inlet through the straight-walled 6.25:1 contraction and raised test chamber.",
        },
      ],
    },
    {
      id: "test-method",
      heading: "02 // TEST METHOD & INSTRUMENTATION",
      body: "Each test object was placed inside the 4.8 × 4.8 in test section upstream of the 120 mm axial fan with the inline variable speed controller set to maximum (100%). Test-section airspeed (2.50 m/s) was estimated from the fan's rated airflow and the duct cross-sectional area rather than measured directly with a probe. Before each trial, a fan-off baseline reading was recorded and subtracted from subsequent readings in software to isolate the aerodynamic force.\n\nDrag force was sampled directly via the ShangHJ 10 kg strain-gauge load cell and HX711 24-bit ADC at 10 Hz (HX711 default output rate) for 10 seconds per trial across 3 trials per object. The table below presents the 5 representative logged readings reported for each object.\n\nSensor Placement Strategy: The load cell is specifically and strategically positioned directly underneath the wind tunnel rather than inside the airstream. Isolating the sensor beneath the raised test chamber prevents incoming wind or stray tunnel drafts from pushing back on the load cell itself, ensuring the only force acting on it is the wind resistance felt by the test object.\n\nTest Objects:\n• Golf Ball — low-frontal-area spherical reference object\n• Hot Wheels Car — 1:64 scale streamlined die-cast car\n• Speaker — 3 × 4 × 1 in rectangular box oriented with its 3 × 4 in face perpendicular to the flow",
      table: {
        headers: ["Method Parameter", "Value / Status"],
        rows: [
          ["Force Sensor & ADC", "ShangHJ 10 kg strain-gauge load cell + HX711 (24-bit)"],
          ["Sensor Placement", "Underneath wind tunnel (isolated from direct airflow)"],
          ["Velocity Measurement", "Estimated from fan rating & duct area (no direct probe)"],
          ["Air Velocity", "2.50 m/s (nominal estimate at max fan setting)"],
          ["Fan Controller Setting", "Maximum (100%)"],
          ["Sampling Rate", "10 Hz (HX711 default output rate)"],
          ["Zeroing / Tare Procedure", "Fan-off baseline reading subtracted in software"],
          ["Sampling Duration", "10 s per trial"],
          ["Number of Trials", "3 trials per object (5 logged readings shown per object)"],
        ],
        caption:
          "Experimental protocol summary reflecting max fan speed, estimated 2.50 m/s airspeed, baseline-subtracted readings, 10 s runs, and 3 trials per object.",
      },
      media: [
        {
          type: "image",
          src: "/projects/wind-tunnel/load-cell-10kg.jpg",
          alt: "ShangHJ 10 kg straight-bar strain-gauge load cell with four-wire bridge leads",
          aspectRatio: "16/9",
          objectFit: "contain",
          caption:
            "ShangHJ 10 kg straight-bar strain-gauge load cell (stamped 10kg) paired with an HX711 24-bit ADC and mounted strategically underneath the wind tunnel.",
        },
      ],
    },
    {
      id: "measured-results",
      heading: "03 // MEASURED DRAG RESULTS & OBJECT COMPARISON",
      body: "All values below come directly from the raw Arduino + HX711 output logs at 2.50 m/s and 10 Hz (no smoothing, filtering, or invented points). The summary table reports both the unrounded exact mean of the 5 readings and the system-printed average, alongside the sample standard deviation (s, n − 1 denominator) and coefficient of variation (CV = s / mean).\n\nScroll below the chart to view each object photographed inside the blue-lit wind tunnel directly next to its individual readings.",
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
      lineChart: {
        title: "Individual Logged Drag Readings Across R1–R5 (Zoomed per Object)",
        xLabels: ["R1", "R2", "R3", "R4", "R5"],
        series: [
          {
            label: "Golf Ball",
            subtitle: "Mean: 0.00268 N | s: 0.00013 N",
            values: [0.0025, 0.0028, 0.0026, 0.0027, 0.0028],
            color: "#4472C4",
            yMin: 0.0022,
            yMax: 0.0030,
            unit: "N",
            decimals: 4,
          },
          {
            label: "Hot Wheels Car",
            subtitle: "Mean: 0.00678 N | s: 0.00019 N",
            values: [0.0065, 0.0069, 0.0067, 0.0068, 0.0070],
            color: "#70AD47",
            yMin: 0.0062,
            yMax: 0.0074,
            unit: "N",
            decimals: 4,
          },
          {
            label: "Speaker (3×4 in face)",
            subtitle: "Mean: 0.03340 N | s: 0.00051 N",
            values: [0.0328, 0.0335, 0.0341, 0.0330, 0.0336],
            color: "#ED7D31",
            yMin: 0.0320,
            yMax: 0.0348,
            unit: "N",
            decimals: 4,
          },
        ],
        caption:
          "Raw unsmoothed readings (n = 5 per object at 2.50 m/s, 10 Hz). Each panel uses its own zoomed Y-axis so reading-to-reading spread around the mean is visible; do not compare vertical positions across panels.",
      },
      resultCards: [
        {
          id: "golf-ball",
          title: "Golf Ball",
          subtitle: "Spherical reference object • 2.50 m/s, 10 Hz",
          badge: "LOWEST DRAG",
          media: {
            type: "image",
            src: "/projects/wind-tunnel/object-golf-ball.jpg",
            alt: "Neon-yellow Callaway golf ball positioned inside the blue-lit 4.8×4.8 inch wind tunnel test section against the force-sensing mount",
            aspectRatio: "16/9",
            objectFit: "contain",
            caption: "Callaway golf ball inside the blue-lit test section positioned ahead of the wired sensor mount and 120 mm axial fan.",
          },
          readings: ["0.0025 N", "0.0028 N", "0.0026 N", "0.0027 N", "0.0028 N"],
          stats: [
            { label: "Mean", value: "0.00268 N" },
            { label: "Reported Avg", value: "0.0027 N" },
            { label: "Sample SD (s)", value: "0.00013 N" },
            { label: "Range / CV", value: "0.0003 N / 4.87%" },
          ],
          note: "Smallest signal (~0.27 gf, just 0.0027% of the 10 kg load cell's 98.07 N range). Assuming a 1.68 in diameter, solid blockage is ~9.6%—near typical 10% wind tunnel guidelines.",
        },
        {
          id: "hot-wheels-car",
          title: "Hot Wheels Car",
          subtitle: "1:64 scale die-cast car • 2.50 m/s, 10 Hz",
          badge: "2.53× GOLF BALL",
          media: {
            type: "image",
            src: "/projects/wind-tunnel/object-hot-wheels.jpg",
            alt: "Blue Hot Wheels die-cast car positioned inside the blue-lit 4.8×4.8 inch wind tunnel test section against the force-sensing mount",
            aspectRatio: "16/9",
            objectFit: "contain",
            caption: "Blue Hot Wheels car inside the blue-lit test section positioned ahead of the wired sensor mount and 120 mm axial fan.",
          },
          readings: ["0.0065 N", "0.0069 N", "0.0067 N", "0.0068 N", "0.0070 N"],
          stats: [
            { label: "Mean", value: "0.00678 N" },
            { label: "Reported Avg", value: "0.0068 N" },
            { label: "Sample SD (s)", value: "0.00019 N" },
            { label: "Range / CV", value: "0.0005 N / 2.84%" },
          ],
          note: "2.53× higher drag than the golf ball (~0.69 gf, 0.0069% of full scale). Exact frontal area is pending measurement, so blockage ratio and Cd cannot yet be isolated from raw force.",
        },
        {
          id: "speaker",
          title: "Speaker (3 × 4 × 1 in)",
          subtitle: "3 × 4 in flat face perpendicular to flow • 2.50 m/s, 10 Hz",
          badge: "52.1% BLOCKAGE",
          badgeVariant: "warning",
          media: {
            type: "image",
            src: "/projects/wind-tunnel/object-speaker.jpg",
            alt: "Black 3×4×1 inch speaker with its 3×4 inch face into the flow inside the blue-lit wind tunnel test section against the force-sensing mount",
            aspectRatio: "16/9",
            objectFit: "contain",
            caption: "3 × 4 × 1 in speaker oriented with its 3 × 4 in face perpendicular to the incoming flow, backed by the wired sensor mount.",
          },
          readings: ["0.0328 N", "0.0335 N", "0.0341 N", "0.0330 N", "0.0336 N"],
          stats: [
            { label: "Mean", value: "0.03340 N" },
            { label: "Reported Avg", value: "0.0334 N" },
            { label: "Sample SD (s)", value: "0.00051 N" },
            { label: "Range / CV", value: "0.0013 N / 1.54%" },
          ],
          note: "12.46× the golf ball and 4.93× the Hot Wheels car (~3.41 gf, 0.034% of full scale). Occupying 12.0 in² of the 23.04 in² duct (52.1%), this reading is heavily distorted by wall blockage.",
        },
      ],
    },
    {
      id: "discussion",
      heading: "04 // DISCUSSION: READINGS, BLOCKAGE & ERROR SOURCES",
      body: "1. What the Readings Show\nThe measured drag increases cleanly across the three geometries: the golf ball averages 0.00268 N (reported 0.0027 N), the Hot Wheels car averages 0.00678 N (2.53× higher than the golf ball), and the 3 × 4 in speaker face averages 0.03340 N (12.46× the golf ball, 4.93× the Hot Wheels car). Because total drag scales as Fd = ½ ρ V² Cd A, raw force combines both aerodynamic efficiency (Cd) and frontal area (A)—so a lower-Cd silhouette can still generate more total drag than a smaller sphere if its exposed area or floor interference is larger.\n\nNotice also the spread behavior: absolute standard deviation rises with force (0.00013 → 0.00019 → 0.00051 N), consistent with larger unsteady wake fluctuations behind blunter bodies, while relative spread (CV) falls sharply (4.87% → 2.84% → 1.54%) because fixed low-end measurement noise makes up a larger share of the tiny golf ball signal.\n\n2. Solid Blockage Effects (Especially the Speaker)\nStandard low-speed wind tunnel practice aims to keep solid blockage (A_object / A_test) below 5–10% so tunnel walls do not squeeze the streamlines around the model. Inside a 4.8 × 4.8 in duct (23.04 in²), the speaker's 3 × 4 in face presents 12.0 in² to the flow—52.1% blockage. That leaves only 11.04 in² of bypass gap around the box (just 0.40 in per side on the 4 in dimension and 0.90 in per side on the 3 in dimension if centered). By continuity, if volumetric flow stayed constant, air squeezing past the speaker would accelerate from 2.50 m/s to ~5.22 m/s (a 2.09× jump). In practice, a small 120 mm axial fan also loses flow rate as backpressure climbs, so both the local velocity profile and upstream pressure field are heavily distorted. As a result, the speaker's 0.0334 N reading reflects a choked, wall-constrained duct flow rather than an open-air drag value. For reference, assuming a standard 1.68 in diameter USGA golf ball gives ~2.22 in² frontal area (~9.6% blockage)—already at the upper edge of typical 10% guidelines.\n\n3. Sensor Range, Resolution, Placement & Other Error Sources\n• Load cell capacity vs. measured force (major error source): A 10 kg strain-gauge load cell has a full-scale range of 98.07 N. Every drag measurement here sits far below 0.04% of full scale—golf ball 0.0027% FS (~0.27 gf), Hot Wheels 0.0069% FS (~0.69 gf), and speaker 0.034% FS (~3.41 gf). Even though the HX711 provides 24-bit resolution, consumer 10 kg kitchen-scale strain gauges are typically prone to thermal drift, creep, hysteresis, and low-end noise far exceeding fractions of a gram-force. Swapping to a much lower-capacity load cell (e.g., 50–100 g) would dramatically improve accuracy and signal-to-noise ratio.\n• Under-deck sensor isolation: Mounting the load cell directly underneath the wind tunnel intentionally shields it from direct wind pressure and stray drafts so it cannot be pushed back by anything other than the drag force felt by the object. Even with that isolation, linkage friction, tare calibration factor accuracy, and thermal zero-offset drift remain important variables.\n• Display resolution & logged subset: Readings are logged to 0.0001 N (~0.01 gf), so the golf ball's total spread (0.0003 N) spans only 3 increments. While each trial ran for 10 s at 10 Hz (3 trials per object), the summary table reflects the 5 representative readings reported per object, so full time-series statistics and trial-to-trial repeatability would further tighten the uncertainty estimate.\n• Proximity to fan & floor boundary layer: As seen in the test-section photos, objects sit on the wooden tunnel floor close to the aft 120 mm fan intake, immersing low profiles like the Hot Wheels car in the floor boundary layer and potentially introducing fan suction non-uniformity.\n• Estimated airspeed (not directly measured): Because 2.50 m/s was estimated from the fan's rating and duct area rather than measured with an anemometer or Pitot tube, actual test-section velocity likely differs—especially when duct resistance (straw honeycomb, taped contraction) or object blockage shifts the fan down its P–Q curve.\n• Build seams & vibration: Hand-built plywood joints, straw-inlet imperfections, taped cardboard contraction seams, and structural fan vibration can all couple into the strain gauge and bias readings.",
      callouts: [
        {
          title: "Speaker Solid Blockage",
          badge: "52.1% (SEVERE)",
          description:
            "12.0 in² out of 23.04 in² test section. Leaves only 0.40 in / 0.90 in wall clearance if centered; ideal bypass speed jumps ~2.09×.",
        },
        {
          title: "Load Cell Utilization",
          badge: "0.0027–0.034% FS",
          description:
            "All three readings sit well below 0.04% of the 10 kg (98.07 N) load cell range—making creep, drift, and noise dominant at low drag.",
        },
        {
          title: "Dynamic Pressure (2.50 m/s)",
          badge: "3.83 Pa",
          description:
            "At ρ = 1.225 kg/m³ and V = 2.50 m/s, q = ½ρV² is only 3.83 Pa, producing gram-force-scale loads across small test models.",
        },
      ],
      table: {
        headers: ["Test Object", "Frontal Area", "Blockage (%)", "% of 10 kg FS", "Free-Stream Validity"],
        rows: [
          [
            "Golf Ball (1.68 in Ø assumed)",
            "~2.22 in²",
            "~9.6%",
            "0.0027% FS (~0.27 gf)",
            "Borderline blockage; very low FS",
          ],
          [
            "Hot Wheels Car",
            "[TBD — unmeasured]",
            "[TBD]",
            "0.0069% FS (~0.69 gf)",
            "Needs frontal area; very low FS",
          ],
          [
            "Speaker (3 × 4 in face)",
            "12.00 in²",
            "52.1%",
            "0.0341% FS (~3.41 gf)",
            "Severely distorted by blockage",
          ],
        ],
        caption:
          "Blockage calculated against the 4.8 × 4.8 in (23.04 in²) test section; full-scale % calculated against the 10 kg (98.07 N) ShangHJ load cell rating.",
      },
    },
  ],
  seo: {
    title: "Subsonic Open-Return Benchtop Wind Tunnel — Thomas Joseph Portfolio",
    description:
      "Wooden benchtop wind tunnel designed and built by Thomas Joseph (12×12 in inlet, 4.8×4.8 in test section, 6.25:1 contraction, 120 mm AC axial fan) with under-deck 10 kg load cell + HX711 Arduino drag testing on a golf ball, Hot Wheels car, and 3×4×1 in speaker.",
  },
};
