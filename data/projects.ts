// Single source of truth for every project.
// The Project section cards (components/ProjectContent.vue) and the
// case-study pages (pages/work/[slug].vue) both read from this file,
// so a project only ever needs editing here.
//
// To add a project: copy one block, give it a unique `slug`
// (it becomes the URL: mufliha.design/work/<slug>), and fill in what you have.
// Every field below `description` is optional — sections without content
// are simply not shown on the page.

export interface ProjectSection {
  heading: string;
  body: string[]; // one string per paragraph
}

export interface GalleryItem {
  src: string; // e.g. "/project/epitrack/01.webp" (put files in public/project/...)
  caption?: string;
  type?: "image" | "video"; // defaults to image
  wide?: boolean; // spans the full width of the gallery
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  studio?: string; // e.g. "Medimedi XR" — shown as a credit label on the card and page
  subtitle?: string;
  tags: string[];
  description: string; // short — shown on the card
  gradient: string; // card/hero fallback when there's no video
  mediaLabel: string;
  video?: string;
  poster?: string;

  // ---- case-study page ----
  year?: string;
  role?: string[];
  tools?: string[];
  collaborators?: string[];
  overview?: string[];
  sections?: ProjectSection[];
  gallery?: GalleryItem[];
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: "epitrack",
    studio: "Medimedi XR",
    title: "EpiTrack — VR Outbreak Investigation",
    subtitle: "A VR epidemiological investigation of an anthrax outbreak",
    tags: [
      "Unity",
      "Blender",
      "Substance Painter",
      "VR Training Simulation",
      "UX Design",
      "Public Health Education",
    ],
    description:
      "A VR epidemiological investigation of an anthrax outbreak in Gunung Kidul. Learners move from patient examination to the household, the livestock, and finally trace contaminated meat.",
    gradient: "linear-gradient(135deg, #7f1d1d, #b45309)",
    mediaLabel: "Screen capture · loop",
    video: "/project/epitrack.mp4",
    poster: "/project/epitrack-poster.jpg",
    role: [
      "Concept & system design",
      "UX & UI design",
      "3D modelling & animation",
      "Technical art",
    ],
    tools: ["Unity", "Blender", "Substance Painter"],
    collaborators: ["BEPH FKKMK UGM", "Medimedi XR"],
    overview: [
      "EpiTrack places learners inside an anthrax outbreak investigation, culturally situated in Gunung Kidul, Yogyakarta. Instead of reading a case report, they carry out the investigation themselves.",
    ],
    sections: [
      {
        heading: "The investigation flow",
        body: [
          "The simulation follows the steps of a real epidemiological investigation: examining the patient, visiting the patient's house, examining the animals, following the blood trace, and finally comparing healthy and contaminated meat.",
        ],
      },
      {
        heading: "My role",
        body: [
          "I conceived and led the design of the system, working across UX design, 3D modelling and animation, technical art and UI design. I took over all of the 3D work for the project's migration to Unity.",
        ],
      },
      {
        heading: "Showcase",
        body: [
          "EpiTrack was shown at Pekan Raya Medika FKKMK UGM in 2026, where visitors, including international students, highlighted the 3D environment and the smooth performance in the headset.",
        ],
      },
    ],
    gallery: [
      { src: "/work/anthrax-01-papules.webp", caption: "Cutaneous anthrax 01: papules" },
      { src: "/work/anthrax-02-vesicles.webp", caption: "02: vesicles & bullae" },
      { src: "/work/anthrax-03-ulceration.webp", caption: "03: erythematous ulceration" },
      { src: "/work/anthrax-04-eschar.webp", caption: "04: eschar. Each stage sculpted and textured separately for real-time VR." },
      {
        src: "/work/anthrax-transmission-infographic.webp",
        caption: "Anthrax transmission cycle: companion infographic (Bahasa Indonesia)",
        wide: true,
      },
    ],
    links: [
      {
        label: "Full case study on Behance",
        href: "https://www.behance.net/gallery/257832595/EpiTrack-VR?platform=direct",
      },
    ],
  },
  {
    slug: "hfvisual",
    studio: "Medimedi XR",
    title: "HFVisual — Cardiac Simulation",
    subtitle: "Heart failure pathophysiology from CCTA-derived models",
    tags: ["Blender", "Unity XR", "Cardiac Simulation"],
    description:
      "Heart failure pathophysiology visualised from CCTA-derived cardiac models. Released as a website, with a WebGL version planned.",
    gradient: "linear-gradient(135deg, #831843, #be123c)",
    mediaLabel: "Turntable render · loop",
    video: "/project/hfvisual.mp4",
    poster: "/project/hfvisual-poster.png",
    role: [
      "CCTA segmentation",
      "3D modelling & animation",
      "Web development",
    ],
    tools: ["Blender", "Unity"],
    collaborators: ["Universitas Gadjah Mada", "Medimedi XR"],
    overview: [
      "HFVisual visualises the pathophysiology of heart failure using cardiac models segmented from CCTA data, so learners can see how the heart changes rather than imagine it from diagrams.",
    ],
    sections: [
      {
        heading: "Current release",
        body: [
          "The first release is a website. A Unity WebGL version is planned next, building towards the complete pathophysiology pathway.",
        ],
      },
    ],
    links: [
      {
        label: "Full case study on Behance",
        href: "https://www.behance.net/gallery/257764931/HFVisual",
      },
    ],
  },
  {
    slug: "parasitology-atlas",
    studio: "Medimedi XR",
    title: "3D Parasitology Atlas",
    subtitle: "Anatomically accurate parasite models for teaching",
    tags: ["ZBrush", "Substance Painter", "Anatomical Modeling"],
    description:
      "A reference atlas of anatomically accurate parasite models for teaching.",
    gradient: "linear-gradient(135deg, #14532d, #0f766e)",
    mediaLabel: "3D render",
    poster: "/work/parasitology-scolex.webp",
    tools: ["ZBrush", "Substance Painter"],
    role: ["3D modelling", "Texturing", "Rendering"],
    collaborators: ["Medimedi XR"],
    overview: [
      "A teaching atlas of 3D parasite models, including Taenia solium and Sarcoptes scabiei, modelled for accuracy and for viewing in the browser.",
    ],
    gallery: [
      {
        src: "/work/parasitology-scolex.webp",
        caption: "Tapeworm scolex with rostellar hooks and suckers",
      },
    ],
    links: [
      { label: "More work on Behance", href: "https://www.behance.net/mufliharihadini" },
    ],
  },
  {
    slug: "scrapar",
    title: "ScrapAR — AR Dental Instrument Training",
    subtitle: "Scaling and root planing procedure in augmented reality",
    tags: ["Unity", "ARCore", "MSc Thesis"],
    description:
      "An AR app for dental instrument identification and procedural training, accepted as a Springer book chapter.",
    gradient: "linear-gradient(135deg, #075985, #0891b2)",
    mediaLabel: "Screen capture · loop",
    video: "/project/ScrapAR.mp4",
    poster: "/project/ScrapAR-poster.png",
    year: "2024",
    role: ["Card illustration", "3D modelling & texturing", "Animation", "AR development & testing"],
    tools: ["Unity", "Blender", "Substance Painter"],
    collaborators: ["Glasgow School of Art"],
    overview: [
      "ScrapAR is my MSc thesis project at the Glasgow School of Art: an augmented reality app for learning dental instrument identification and the scaling and root planing procedure. I built it end to end: modelling, coding and testing.",
    ],
    sections: [
      {
        heading: "Publication",
        body: [
          "The project is published as a first-author chapter, \"ScrapAR—Scaling and Root Planing Procedure AR\", in Medical Visualization and Applications of Technology – Vol III (Springer, Biomedical Visualization vol. 13, 2026).",
        ],
      },
    ],
    gallery: [
      { src: "/work/scrapar-instrument-card.webp", caption: "Instrument card: scan to view a 3D periodontal probe" },
      { src: "/work/scrapar-procedure-card.webp", caption: "Procedure card: scan to play the Gracey curette animation" },
      { src: "/work/scrapar-probing-render.webp", caption: "Procedure render: periodontal probing", wide: true },
    ],
    links: [
      {
        label: "GSA Postgraduate Showcase 2024",
        href: "https://2024.gsapostgradshowcase.net/mufliha-santi-rihadini/",
      },
    ],
  },
  {
    slug: "dentulearn",
    title: "DentuLearn — WebGL Oral Health Education",
    subtitle: "Collaborative oral health learning in the browser",
    tags: ["WebGL", "Accessibility", "Oral Health Education"],
    description:
      "A browser-based collaborative learning app for oral health education, no specialist hardware required.",
    gradient: "linear-gradient(135deg, #4c1d95, #7c3aed)",
    mediaLabel: "Screen capture · loop",
    video: "/project/DentuLearn.mp4",
    poster: "/project/DentuLearn-poster.png",
    year: "2024",
    tools: ["WebGL"],
    collaborators: ["Glasgow School of Art"],
    overview: [
      "DentuLearn is a browser-based, collaborative learning app for oral health education. Running on WebGL, it needs no specialist hardware, so anyone with a browser can use it.",
    ],
    links: [
      {
        label: "GSA Postgraduate Showcase 2024",
        href: "https://2024.gsapostgradshowcase.net/mufliha-santi-rihadini/",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
