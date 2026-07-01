import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONT = fontFamily;

// NeuraFlow cobalt palette — dark obsidian + cobalt/ice-blue/silver
export const COLORS = {
  bg: "#03050C",
  bg2: "#0B0A16",
  cobalt: "#1D63FF",
  cobaltDeep: "#0B2FA8",
  ice: "#93C5FD",
  iceLight: "#BFDBFE",
  silver: "#E2E8F0",
  white: "#FFFFFF",
  ink: "#0F172A",
  muted: "#64748B",
};

export const GRADIENT = "linear-gradient(90deg, #1D63FF, #93C5FD, #E2E8F0)";
export const GRADIENT_COBALT = "linear-gradient(135deg, #1D63FF, #38BDF8)";
export const GRADIENT_SILVER = "linear-gradient(90deg, #93C5FD, #E2E8F0)";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_WHIP = [0.85, 0, 0.15, 1] as const;
