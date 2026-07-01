const ESC = "\x1b[";

export const ansi = {
  reset: `${ESC}0m`,
  bold: `${ESC}1m`,
  dim: `${ESC}2m`,
  italic: `${ESC}3m`,
  cyan: `${ESC}36m`,
  magenta: `${ESC}35m`,
  yellow: `${ESC}33m`,
  green: `${ESC}32m`,
  red: `${ESC}31m`,
  blue: `${ESC}34m`,
  white: `${ESC}37m`,
  gray: `${ESC}90m`,
  rgb: (r: number, g: number, b: number) => `${ESC}38;2;${r};${g};${b}m`,
};

const paint = (s: string, code: string) => `${code}${s}${ansi.reset}`;
export const col = {
  cyan: (s: string) => paint(s, ansi.cyan),
  magenta: (s: string) => paint(s, ansi.magenta),
  yellow: (s: string) => paint(s, ansi.yellow),
  green: (s: string) => paint(s, ansi.green),
  red: (s: string) => paint(s, ansi.red),
  blue: (s: string) => paint(s, ansi.blue),
  dim: (s: string) => paint(s, ansi.dim),
  bold: (s: string) => paint(s, ansi.bold),
  gray: (s: string) => paint(s, ansi.gray),
};

function lerp(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t);
}
function gradient(t: number): string {
  // cyan (0,220,255) -> blue -> magenta (220,60,255)
  const r = t < 0.5 ? lerp(0, 120, t * 2) : lerp(120, 220, (t - 0.5) * 2);
  const g = t < 0.5 ? lerp(220, 90, t * 2) : lerp(90, 60, (t - 0.5) * 2);
  const b = 255;
  return ansi.rgb(r, g, b);
}

const GLYPHS: Record<string, string[]> = {
  Z: ["█████", "    █", "   █ ", "  █  ", "█████"],
  O: [" ███ ", "█   █", "█   █", "█   █", " ███ "],
  L: ["█    ", "█    ", "█    ", "█    ", "████ "],
  I: ["███", " █ ", " █ ", " █ ", "███"],
  B: ["███ ", "█  █", "███ ", "█  █", "███ "],
  T: ["█████", "  █  ", "  █  ", "  █  ", "  █  "],
  S: [" ███", "█   ", " ███", "   █", "███ "],
};

export function banner() {
  const word = "ZOOLIBOTS";
  const rows = 5;
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = "";
    for (let i = 0; i < word.length; i++) {
      const glyph = GLYPHS[word[i]!]!;
      const ch = glyph[r] ?? "";
      const code = gradient(i / (word.length - 1));
      // color only the block chars, keep spaces uncolored
      line += [...ch]
        .map((c) => (c === "█" ? `${code}█${ansi.reset}` : " "))
        .join("");
      line += " ";
    }
    lines.push(line);
  }
  const width = Math.max(...lines.map((l) => l.replace(/\x1b\[[0-9;]*m/g, "").length));
  const pad = " ".repeat(Math.max(0, Math.floor((width - 60) / 2)));
  console.log(pad + col.dim("┌" + "─".repeat(width + 4) + "┐"));
  for (const l of lines) {
    const plain = l.replace(/\x1b\[[0-9;]*m/g, "");
    const left = Math.max(0, Math.floor((width - plain.length) / 2));
    console.log(pad + col.dim("│") + " ".repeat(left) + l + " ".repeat(Math.max(0, width - plain.length - left)) + col.dim("│"));
  }
  console.log(
    pad +
      col.dim("└" + "─".repeat(width + 4) + "┘") +
      "\n" +
      pad +
      "  " +
      col.dim("business operations cli — 56 skills, one command") +
      "\n",
  );
}

export function hr(label?: string) {
  const line = col.gray("─".repeat(64));
  if (!label) return console.log(line);
  console.log(col.gray("─ ") + col.cyan(label) + col.gray(" " + "─".repeat(Math.max(0, 60 - label.length))));
}

export function ok(msg: string) {
  console.log(col.green("✓") + " " + msg);
}
export function warn(msg: string) {
  console.log(col.yellow("!") + " " + msg);
}
export function err(msg: string) {
  console.log(col.red("✗") + " " + msg);
}
