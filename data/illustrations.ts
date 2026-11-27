// Illustration gallery shown on the /work page.
// Each item is one image (or one image from a series). Clicking a tile opens
// it full size with its caption.
//
// Images live in public/work/. Each has two files:
//   <name>.webp        full size (up to 2000px)  -> `src`
//   <name>-thumb.webp  800px, used in the grid   -> `thumb`
//
// `category` drives the filter buttons. `project` (optional) is a project slug
// from data/projects.ts — the lightbox then links to that project's page.

export type IllustrationCategory = "3D" | "2D figures" | "Infographics";

export interface Illustration {
  src: string;
  thumb: string;
  title: string;
  caption: string;
  category: IllustrationCategory;
  series?: string; // groups images from the same series
  credit?: string;
  studio?: string; // short label shown on the grid tile, e.g. "Medimedi XR"
  project?: string;
}

const w = (name: string) => ({
  src: `/work/${name}.webp`,
  thumb: `/work/${name}-thumb.webp`,
});

const MEDIMEDI = "Created at Medimedi XR";

export const illustrations: Illustration[] = [
  // ---- 3D ----
  {
    ...w("heart-four-chamber-cutaway"),
    title: "Cardiac anatomy: four-chamber cutaway",
    caption:
      "A detailed 3D heart showing the valves, chordae tendineae and papillary muscles. Built so the same model works for stills, animation and real-time use.",
    category: "3D",
    series: "Cardiac anatomy",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("heart-av-valve-interior"),
    title: "Cardiac anatomy: atrioventricular valve apparatus",
    caption:
      "Interior view from inside the ventricle, looking up at the atrioventricular valve.",
    category: "3D",
    series: "Cardiac anatomy",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("anthrax-01-papules"),
    title: "Cutaneous anthrax 01: papules",
    caption:
      "First of four lesion stages sculpted and textured for the EpiTrack VR outbreak investigation, so learners can recognise how the lesion changes over time.",
    category: "3D",
    series: "Cutaneous anthrax",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "epitrack",
  },
  {
    ...w("anthrax-02-vesicles"),
    title: "Cutaneous anthrax 02: vesicles & bullae",
    caption: "Second lesion stage, modelled for real-time rendering in VR.",
    category: "3D",
    series: "Cutaneous anthrax",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "epitrack",
  },
  {
    ...w("anthrax-03-ulceration"),
    title: "Cutaneous anthrax 03: erythematous ulceration",
    caption: "Third lesion stage, modelled for real-time rendering in VR.",
    category: "3D",
    series: "Cutaneous anthrax",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "epitrack",
  },
  {
    ...w("anthrax-04-eschar"),
    title: "Cutaneous anthrax 04: eschar",
    caption: "Final lesion stage: the characteristic black eschar.",
    category: "3D",
    series: "Cutaneous anthrax",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "epitrack",
  },
  {
    ...w("elbow-a-epicondyle-fracture"),
    title: "Elbow fractures A: epicondyle fracture",
    caption:
      "From a 3D series explaining elbow injury in relation to the ulnar nerve. Matching camera, lighting and colour let the images sit side by side in a lecture, article or patient leaflet.",
    category: "3D",
    series: "Elbow fractures & the ulnar nerve",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("elbow-b-comminuted-humerus"),
    title: "Elbow fractures B: comminuted distal humerus",
    caption: "Second image in the elbow fracture series.",
    category: "3D",
    series: "Elbow fractures & the ulnar nerve",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("elbow-c-after-fixation"),
    title: "Elbow fractures C: after fixation",
    caption: "Final image in the elbow fracture series.",
    category: "3D",
    series: "Elbow fractures & the ulnar nerve",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("parasitology-scolex"),
    title: "Tapeworm scolex",
    caption:
      "Scolex with rostellar hooks and suckers, sculpted and rendered for a medical-education atlas.",
    category: "3D",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "parasitology-atlas",
  },
  {
    ...w("scrapar-probing-render"),
    title: "Periodontal probing",
    caption: "Procedure render from ScrapAR, my MSc AR project.",
    category: "3D",
    project: "scrapar",
  },

  // ---- 2D figures ----
  {
    ...w("figure-normal-heart"),
    title: "Normal heart: chambers, valves & blood flow",
    caption:
      "Labelled teaching figure for medical students, with a clear reading order and consistent colour coding (Bahasa Indonesia).",
    category: "2D figures",
    series: "Educational figures",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("figure-vsd-eisenmenger"),
    title: "VSD to Eisenmenger syndrome",
    caption:
      "Pathophysiology figure showing the progression from a ventricular septal defect to Eisenmenger syndrome (Bahasa Indonesia).",
    category: "2D figures",
    series: "Educational figures",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("figure-ecg-12-lead"),
    title: "12-lead ECG electrode placement",
    caption: "Teaching figure for chest and limb lead placement (Bahasa Indonesia).",
    category: "2D figures",
    series: "Educational figures",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
  },
  {
    ...w("research-rat-lip-incision"),
    title: "Research procedure: lower-lip incision in a rat model",
    caption: "Procedure illustration drawn for a study protocol (Bahasa Indonesia).",
    category: "2D figures",
  },
  {
    ...w("scrapar-instrument-card"),
    title: "ScrapAR instrument card",
    caption:
      "Illustrated card: scan it with a phone to view a 3D periodontal probe.",
    category: "2D figures",
    series: "ScrapAR cards",
    project: "scrapar",
  },
  {
    ...w("scrapar-procedure-card"),
    title: "ScrapAR procedure card",
    caption: "Scan to play the Gracey curette animation.",
    category: "2D figures",
    series: "ScrapAR cards",
    project: "scrapar",
  },

  // ---- Infographics ----
  {
    ...w("anthrax-transmission-infographic"),
    title: "Anthrax transmission cycle",
    caption:
      "How Bacillus anthracis spores move between soil, livestock, meat and insects, and the three routes of human infection. Designed to be read at a glance by students and community health workers (Bahasa Indonesia).",
    category: "Infographics",
    credit: MEDIMEDI,
    studio: "Medimedi XR",
    project: "epitrack",
  },
];

export const illustrationCategories: IllustrationCategory[] = [
  "3D",
  "2D figures",
  "Infographics",
];
