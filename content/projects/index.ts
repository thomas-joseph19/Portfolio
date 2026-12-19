import { Project } from "./_schema";
import { planetaryGearProject } from "./planetary-gear";
import { hprL1RocketProject } from "./hpr-l1-rocket";
import { ucfBoatDesignProject } from "./ucf-boat-design";
import { bionicHandProject } from "./bionic-hand";
import { windTunnelProject } from "./wind-tunnel";

// Export array of all projects in the portfolio source of truth
export const projects: Project[] = [
  windTunnelProject,
  hprL1RocketProject,
  ucfBoatDesignProject,
  bionicHandProject,
  planetaryGearProject,
];

export * from "./_schema";
