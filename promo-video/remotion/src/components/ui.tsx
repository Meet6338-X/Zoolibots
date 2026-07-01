import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, spring, Easing } from "remotion";
import { COLORS, GRADIENT, FONT } from "../theme";

/* ---------- 4-point star (Zelios signature) ---------- */
export const Star: React.FC<{ size?: number; color?: string; rotate?: number; glow?: boolean }> = ({
  size = 64,
  color = COLORS.magenta,
  rotate = 0,
  glow = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rotate}deg)`, filter: glow ? `drop-shadow(0 0 ${size / 4}px ${color})` : undefined }}>
    <path
      d="M50 0 L61 39 L100 50 L61 61 L50 100 L39 61 L0 50 L39 39 Z"
      fill={color}
    />
  </svg>
);

/* ---------- Background: dark glass or light alabaster with glow orbs ---------- */
export const GlowBackground: React.FC<{ mode?: "dark" | "light"; drift?: number }> = ({ mode = "dark", drift = 0 }) => {
  const frame = useCurrentFrame();
  const t = drift + frame / 300;
  if (mode === "light") {
    return (
      <AbsoluteFill style={{ background: COLORS.lightBg, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", left: -250 + Math.sin(t) * 40, top: -300, background: "rgba(168,85,247,0.20)", filter: "blur(120px)" }} />
        <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", right: -250 - Math.sin(t) * 40, bottom: -350, background: "rgba(59,130,246,0.16)", filter: "blur(120px)" }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: COLORS.darkBg, overflow: "hidden" }}>
      {/* volumetric light cones */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(29,99,255,0.14), transparent 55%)", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", width: 1000, height: 1000, borderRadius: "50%", left: "55%", top: -450, background: "radial-gradient(circle, rgba(124,58,237,0.28), transparent 65%)", filter: "blur(90px)", transform: `translateX(${Math.sin(t) * 60}px)` }} />
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", left: -350, bottom: -400, background: "radial-gradient(circle, rgba(37,99,235,0.22), transparent 65%)", filter: "blur(100px)", transform: `translateX(${-Math.sin(t) * 50}px)` }} />
      {/* rising particles */}
      {[...Array(14)].map((_, i) => {
        const x = (i * 137.5) % 100;
        const speed = 0.4 + (i % 5) * 0.15;
        const y = 100 - ((frame * speed + i * 60) % 120);
        return <div key={i} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.35)" }} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------- Kinetic word: masked rise + optional gradient/bloom ---------- */
export const KineticWord: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  gradient?: boolean;
  weight?: number;
}> = ({ text, delay = 0, size = 96, color = COLORS.white, gradient = false, weight = 800 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { mass: 0.7, stiffness: 220, damping: 14 } });
  const y = interpolate(progress, [0, 1], ["110%", "0%"]);
  const blur = interpolate(progress, [0, 0.4, 1], [8, 2, 0]);
  const style: React.CSSProperties = {
    fontFamily: FONT,
    fontSize: size,
    fontWeight: weight,
    letterSpacing: "-0.035em",
    lineHeight: 1.05,
    display: "inline-block",
    transform: `translateY(${y})`,
    filter: `blur(${blur}px)`,
    color: gradient ? COLORS.silver : color,
    padding: "0 0.08em",
  };
  return (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.08em" }}>
      <span style={style}>{text}</span>
      {gradient && (
        <span aria-hidden style={{ ...style, position: "absolute", filter: "blur(18px)", opacity: 0.5, zIndex: -1 }}>
          {text}
        </span>
      )}
    </span>
  );
};

/* ---------- Phrase: sequence of words on beats ---------- */
export const KineticPhrase: React.FC<{
  words: { text: string; gradient?: boolean; color?: string }[];
  startFrame?: number;
  wordGap?: number;
  size?: number;
}> = ({ words, startFrame = 0, wordGap = 8, size = 96 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `${size * 0.28}px`, fontFamily: FONT }}>
      {words.map((w, i) => (
        <span key={i} style={{ opacity: frame >= startFrame + i * wordGap ? 1 : 0 }}>
          <KineticWord text={w.text} delay={Math.max(0, startFrame + i * wordGap)} size={size} gradient={w.gradient} color={w.color} />
        </span>
      ))}
    </div>
  );
};

/* ---------- Glass card ---------- */
export const GlassCard: React.FC<{
  mode?: "dark" | "light";
  width?: number;
  height?: number;
  radius?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ mode = "dark", width = 420, height = 260, radius = 24, style, children }) => (
  <div
    style={{
      width,
      height,
      borderRadius: radius,
      fontFamily: FONT,
      ...(mode === "dark"
        ? {
            background: "rgba(15,23,42,0.55)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.18)",
          }
        : {
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(15,23,42,0.08)",
            boxShadow: "0 25px 60px rgba(37,99,235,0.14)",
          }),
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- Animated counter ---------- */
export const Counter: React.FC<{ to: number; delay?: number; duration?: number; suffix?: string; prefix?: string; size?: number; gradient?: boolean }> = ({
  to,
  delay = 0,
  duration = 60,
  suffix = "",
  prefix = "",
  size = 120,
  gradient = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, durationInFrames: duration, config: { damping: 200 } });
  const val = Math.round(interpolate(p, [0, 1], [0, to]));
  return (
    <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 800, letterSpacing: "-0.04em", color: gradient ? COLORS.silver : COLORS.ink, lineHeight: 1 }}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </div>
  );
};

/* ---------- Morph progress bar → checkmark ---------- */
export const MorphBar: React.FC<{ delay?: number; from?: number; to?: number; label?: string }> = ({ delay = 0, from = 1500, to = 1498, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, durationInFrames: 90, config: { damping: 100 } });
  const credits = Math.round(interpolate(p, [0, 1], [from, to]));
  const checkP = spring({ frame: frame - delay - 90, fps, config: { mass: 0.7, stiffness: 200, damping: 14 } });
  const width = interpolate(p, [0, 1], [30, 100]);
  return (
    <div style={{ width: 640, fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.muted, fontSize: 22, marginBottom: 12 }}>
        <span>{label ?? "credits"}</span>
        <span style={{ fontWeight: 700, color: COLORS.ink }}>{credits} cr</span>
      </div>
      <div style={{ height: 18, borderRadius: 9, background: "rgba(15,23,42,0.08)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${width}%`, borderRadius: 9, background: GRADIENT, boxShadow: "0 0 24px rgba(168,85,247,0.5)" }} />
      </div>
      {checkP > 0 && (
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 14, transform: `scale(${interpolate(checkP, [0, 1], [0, 1])})` }}>
          <svg width={44} height={44} viewBox="0 0 44 44">
            <circle cx={22} cy={22} r={20} fill="none" stroke={COLORS.blue} strokeWidth={3} />
            <path d="M13 23 L20 30 L32 16" fill="none" stroke={COLORS.blue} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 30, fontWeight: 800, color: COLORS.ink }}>Action executed</span>
        </div>
      )}
    </div>
  );
};

/* ---------- Fake terminal ---------- */
export const Terminal: React.FC<{ lines: { text: string; color?: string; at?: number }[]; startY?: number }> = ({ lines, startY = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <GlassCard mode="dark" width={860} height={420} radius={20} style={{ padding: "28px 32px", background: "rgba(5,8,20,0.85)" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: "50%", background: c }} />)}
      </div>
      <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 24, lineHeight: 1.9 }}>
        {lines.map((l, i) => {
          const at = (l.at ?? i * 18) + startY;
          const on = frame >= at;
          return (
            <div key={i} style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 14}px)`, transition: "none", color: l.color ?? "#E2E8F0", whiteSpace: "pre" }}>
              {l.text}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};

/* ---------- Scene wrapper: whip-out exit (last 10 frames zoom+blur) ---------- */
export const SceneWrap: React.FC<{ duration: number; children: React.ReactNode; mode?: "dark" | "light" }> = ({ duration, children, mode = "dark" }) => {
  const frame = useCurrentFrame();
  const exitStart = duration - 10;
  const p = frame >= exitStart ? (frame - exitStart) / 10 : 0;
  return (
    <AbsoluteFill style={{ transform: `scale(${1 + p * 0.15}) translateY(${-p * 40}px)`, filter: `blur(${p * 10}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- Floating orbs / pills row ---------- */
export const Pill: React.FC<{ label: string; color?: string; size?: number }> = ({ label, color = COLORS.blue, size = 54 }) => (
  <div style={{
    padding: "14px 26px", borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: size * 0.42,
    background: "#fff", color: COLORS.ink, border: `2px solid ${color}`,
    boxShadow: `0 14px 40px ${color}33`, whiteSpace: "nowrap",
  }}>
    {label}
  </div>
);

/* ---------- Brand icon (simpleicons SVG) ---------- */
export const Icon: React.FC<{ name: string; size?: number; bg?: string; pad?: number }> = ({ name, size = 56, bg = "rgba(255,255,255,0.06)", pad = 12 }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.28, background: bg,
    border: "1px solid rgba(147,197,253,0.25)", display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 10px 30px rgba(29,99,255,0.18)",
  }}>
    <Img src={staticFile(`icons/${name}.svg`)} style={{ width: size - pad * 2, height: size - pad * 2 }} />
  </div>
);
