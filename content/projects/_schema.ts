export type ProjectStatus =
  | "concept"
  | "in-development"
  | "prototyping"
  | "testing"
  | "completed"
  | "archived";

export interface MediaItem {
  type: "image" | "video" | "cad-render" | "diagram" | "3d-cad-model";
  src: string | null;        // null => render AWAITING MEDIA placeholder
  cadModelUrl?: string | null; // URL path to .stl, .gltf, or .glb CAD model for interactive 3D rendering
  alt: string;
  aspectRatio: string;       // e.g. "16/9", "4/3", "4/5" — required even when src is null
  objectFit?: "cover" | "contain"; // "contain" prevents cropping tall/portrait photos
  caption?: string;
  placeholderLabel?: string; // Custom badge / header text for placeholder state
}

export interface CodeSnippet {
  language: string;
  filename?: string;
  code: string;
  caption?: string;
}

export interface ProjectTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ProjectCallout {
  title: string;
  description: string;
  badge?: string;
}

export interface BarChartDatum {
  label: string;
  value: number;
  error?: number;          // e.g. ±1 sample standard deviation
  subtitle?: string;
  highlight?: boolean;     // e.g. flag high-blockage object
}

export interface ProjectBarChart {
  title: string;
  yAxisLabel: string;
  unit: string;
  maxValue?: number;
  decimals?: number;
  errorLabel?: string;
  data: BarChartDatum[];
  caption?: string;
}

export interface ProjectResultCard {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: "default" | "warning";
  media: MediaItem;
  readings: string[];
  stats: { label: string; value: string }[];
  note?: string;
}

export interface LineChartSeries {
  label: string;
  values: number[];
  color?: string;
  yMin?: number;
  yMax?: number;
  unit: string;
  decimals?: number;
  subtitle?: string;
}

export interface ProjectLineChart {
  title: string;
  xLabels: string[];
  series: LineChartSeries[];
  caption?: string;
}

export interface ProjectSection {
  id: string;                // stable id for anchor links / reordering
  heading: string;
  body: string | null;       // null => render placeholder text for this section
  media?: MediaItem[];
  codeSnippet?: CodeSnippet;
  table?: ProjectTable;
  barChart?: ProjectBarChart;
  lineChart?: ProjectLineChart;
  resultCards?: ProjectResultCard[];
  callouts?: ProjectCallout[];
}

export interface Project {
  slug: string;               // URL-safe, drives /projects/[slug]
  title: string | null;
  shortDescription: string | null;
  fullOverview: string | null;
  status: ProjectStatus | null;
  role: string | null;
  timeline: string | null;
  categories: string[];       // freeform, drives filter UI — no hardcoded enum
  tags: string[];
  technologies: string[];
  skills: string[];
  featured: boolean;
  thumbnail: MediaItem;
  heroMedia: MediaItem;
  gallery: MediaItem[];
  sections: ProjectSection[]; // ordered, modular — supports objective, requirements,
                               // design process, engineering work, results, next steps, etc.
  seo: {
    title: string | null;
    description: string | null;
  };
}
