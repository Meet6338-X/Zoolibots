import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, spring } from "remotion";
import { COLORS, FONT, GRADIENT } from "./theme";
import { GlowBackground, KineticWord, GlassCard, SceneWrap, Icon } from "./components/ui";
import { ICONS } from "./icons-data";

const center: React.CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: FONT, color: "#FFFFFF" };
const pop = (frame: number, at: number, cfg?: object) => spring({ frame: frame - at, fps: 60, config: cfg ?? { mass: 0.7, stiffness: 260, damping: 16 } });
const gradText: React.CSSProperties = { color: "#E2E8F0", textShadow: "0 0 30px rgba(147,197,253,0.45)" };

/* ================= S1 — HOOK (450f / 7.5s) ================= */
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrap duration={450}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        {frame < 230 && (
          <div style={{ textAlign: "center" }}>
            <KineticWord text="YOUR BUSINESS" size={96} color={COLORS.ice} delay={4} />
            <KineticWord text="NEVER SLEEPS." size={96} gradient delay={18} />
          </div>
        )}
        {frame >= 230 && (
          <div style={{ textAlign: "center", opacity: pop(frame, 230) }}>
            <KineticWord text="SO SHOULD" size={96} color={COLORS.white} delay={230} />
            <KineticWord text="YOUR TEAM." size={110} gradient delay={244} />
          </div>
        )}
        <div style={{ position: "absolute", bottom: 110, fontFamily: FONT, fontSize: 28, color: "rgba(147,197,253,0.7)", letterSpacing: "0.3em", opacity: pop(frame, 330) }}>
          ZOOLIBOTS
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S2 — JUGGLING (510f / 8.5s) ================= */
const JUGGLE_OK = ["whatsapp", "instagram", "gmail", "googleadsense", "zoho", "shopify", "google", "youtube", "discord", "notion", "stripe", "etsy"];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const calm = spring({ frame: frame - 280, fps: 60, config: { damping: 20, stiffness: 70 } });
  return (
    <SceneWrap duration={510}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 700, color: "rgba(255,255,255,0.65)", letterSpacing: "0.12em", marginBottom: 8, opacity: pop(frame, 0) }}>
          TODAY YOU'RE JUGGLING
        </div>
        <div style={{ position: "relative", width: "100%", height: "72%" }}>
          {JUGGLE_OK.map((name, i) => {
            const ang = (i / JUGGLE_OK.length) * Math.PI * 2 + frame * 0.006 * (i % 2 ? 1 : -1);
            const radius = (300 + (i % 3) * 80) * (1 - calm * 0.6);
            const x = Math.cos(ang) * radius;
            const y = Math.sin(ang) * radius * 0.58;
            const scale = 1 - calm * 0.45;
            return (
              <div key={name} style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`, opacity: 1 - calm * 0.7 }}>
                <Icon name={name} size={64} />
              </div>
            );
          })}
          <div style={{
            position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(frame, 330, { damping: 12, stiffness: 200 })})`,
            fontFamily: FONT, fontSize: 44, fontWeight: 800, color: COLORS.ice,
            border: `4px solid ${COLORS.cobalt}`, borderRadius: 16, padding: "10px 30px",
            background: "rgba(3,5,12,0.92)", boxShadow: "0 0 50px rgba(29,99,255,0.5)",
          }}>
            all by yourself
          </div>
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S3 — CLOUD MACHINE (510f / 8.5s) ================= */
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = frame * 1.1;
  const breathe = 1 + Math.sin(frame / 40) * 0.02;
  return (
    <SceneWrap duration={510}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 800, textAlign: "center", marginBottom: 30, color: "#FFFFFF", opacity: pop(frame, 0) }}>
          Meet your <span style={gradText}>cloud machine.</span>
        </div>
        <div style={{ position: "relative", width: 420, height: 320, transform: `scale(${breathe})` }}>
          {[0, 1, 2].map((r) => (
            <div key={r} style={{
              position: "absolute", inset: -30 - r * 40, borderRadius: "50%",
              border: `1.5px solid rgba(147,197,253,${0.35 - r * 0.1})`,
              transform: `rotateX(70deg) rotateZ(${spin * (r % 2 ? -1 : 1)}deg)`,
            }} />
          ))}
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", gap: 18 }}>
            {[0, 1, 2].map((u) => (
              <GlassCard key={u} mode="dark" width={300} height={72} radius={16} style={{ display: "flex", alignItems: "center", padding: "0 26px", gap: 16, border: "1px solid rgba(147,197,253,0.3)", boxShadow: "0 0 40px rgba(29,99,255,0.25)" }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: COLORS.cobalt, boxShadow: "0 0 14px #1D63FF" }} />
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: "linear-gradient(90deg, rgba(147,197,253,0.7), rgba(147,197,253,0.15))" }} />
                <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 16, color: COLORS.ice }}>24/7</div>
              </GlassCard>
            ))}
          </div>
          <div style={{ position: "absolute", inset: -120, background: "radial-gradient(ellipse, rgba(29,99,255,0.35), transparent 65%)", filter: "blur(30px)", zIndex: -1 }} />
        </div>
        <div style={{ display: "flex", gap: 50, marginTop: 40 }}>
          {["Always on", "Never sleeps", "Handles everything"].map((t, i) => (
            <div key={t} style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#fff", opacity: pop(frame, 170 + i * 45) }}>
              <span style={{ color: COLORS.ice }}>✓</span> {t}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S4 — YOUR TEAM (570f / 9.5s) ================= */
const TEAM = [
  { icon: "📣", role: "Marketing Engineer", does: "SEO · Ads · Content · Social" },
  { icon: "🤝", role: "Sales Engineer", does: "Leads · Outreach · Closing" },
  { icon: "💰", role: "Finance Engineer", does: "Invoices · Cash flow · Tax" },
  { icon: "⚙️", role: "Ops Engineer", does: "Orders · Reviews · Vendors" },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrap duration={570}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 800, textAlign: "center", marginBottom: 12, color: "#FFFFFF", opacity: pop(frame, 0) }}>
          Inside it lives <span style={gradText}>your team.</span>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 27, color: "rgba(255,255,255,0.6)", marginBottom: 48, opacity: pop(frame, 60) }}>
          specialists on call 24/7 — no hiring, no training
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {TEAM.map((t, i) => {
            const p = pop(frame, 100 + i * 55, { damping: 14, stiffness: 220 });
            return (
              <GlassCard key={t.role} mode="dark" width={620} height={160} radius={22} style={{ opacity: p, transform: `translateX(${interpolate(p, [0, 1], [i % 2 ? 120 : -120, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`, display: "flex", alignItems: "center", gap: 26, padding: "0 34px", border: "1px solid rgba(147,197,253,0.22)" }}>
                <div style={{ fontSize: 56 }}>{t.icon}</div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: "#fff" }}>{t.role}</div>
                  <div style={{ fontFamily: FONT, fontSize: 20, color: COLORS.ice, marginTop: 6 }}>{t.does}</div>
                </div>
                <div style={{ marginLeft: "auto", fontSize: 26 }}>🟢</div>
              </GlassCard>
            );
          })}
        </div>
        <div style={{ marginTop: 42, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#fff", opacity: pop(frame, 380) }}>
          Starter plan: <span style={gradText}>machine + 2+ engineers</span>
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S5 — FUNCTIONALITY (570f / 9.5s) ================= */
const CAPS = [
  { icon: "google", label: "Get found on Google" },
  { icon: "whatsapp", label: "Win customers on WhatsApp" },
  { icon: "gmail", label: "Outreach that lands" },
  { icon: "googleadsense", label: "Ads that convert" },
  { icon: "zoho", label: "Invoices & cash flow" },
  { icon: "instagram", label: "Content everywhere" },
  { icon: "yelp", label: "Reviews & reputation" },
  { icon: "shopify", label: "Orders & listings" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const GROUPS = [CAPS.slice(0, 4), CAPS.slice(4)];
  const phase = frame < 270 ? 0 : 1;
  const local = phase === 0 ? frame : frame - 270;
  const caps = GROUPS[phase]!;
  return (
    <SceneWrap duration={570}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, textAlign: "center", marginBottom: 14, color: "#FFFFFF", opacity: pop(frame, 0) }}>
          It handles <span style={gradText}>everything.</span>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 24, color: "rgba(255,255,255,0.5)", marginBottom: 44, letterSpacing: "0.1em" }}>
          {phase === 0 ? "MARKETING & SALES" : "MONEY & OPERATIONS"}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          {caps.map((c, i) => {
            const p = pop(local, 70 + i * 55, { damping: 15, stiffness: 240 });
            return (
              <GlassCard key={c.label} mode="dark" width={700} height={130} radius={20} style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`, display: "flex", alignItems: "center", gap: 26, padding: "0 34px", border: "1px solid rgba(147,197,253,0.2)" }}>
                <Icon name={c.icon} size={68} />
                <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#fff" }}>{c.label}</div>
                <div style={{ marginLeft: "auto", fontSize: 28, color: COLORS.ice }}>✓</div>
              </GlassCard>
            );
          })}
        </div>
        {frame >= 500 && (
          <div style={{ marginTop: 40, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#fff", opacity: pop(frame, 500) }}>
            Every function. <span style={gradText}>Handled.</span>
          </div>
        )}
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S6 — TWO PLANS (570f / 9.5s) ================= */
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrap duration={600}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={center}>
        <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 800, textAlign: "center", marginBottom: 44, color: "#FFFFFF", opacity: pop(frame, 0) }}>
          Two ways to <span style={gradText}>start.</span>
        </div>
        <div style={{ display: "flex", gap: 38, alignItems: "stretch" }}>
          <GlassCard mode="dark" width={640} height={430} radius={28} style={{ opacity: pop(frame, 60), transform: `translateY(${interpolate(pop(frame, 60), [0, 1], [60, 0])}px)`, display: "flex", flexDirection: "column", padding: "40px 38px", border: "1px solid rgba(147,197,253,0.3)" }}>
            <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 700, color: COLORS.ice, letterSpacing: "0.15em" }}>STARTER</div>
            <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 800, color: "#fff", margin: "12px 0 6px" }}>For new businesses</div>
            <div style={{ fontFamily: FONT, fontSize: 23, color: "rgba(255,255,255,0.65)", lineHeight: 1.55, marginBottom: 22 }}>
              Get found. Get sales. Get paid.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontFamily: FONT, fontSize: 24, color: "#fff" }}>
              <div>☁️ 1 cloud machine · 24/7</div>
              <div>👷 2+ engineers on call</div>
              <div>📣 Marketing · Sales · Money · Ops</div>
            </div>
          </GlassCard>
          <GlassCard mode="dark" width={640} height={430} radius={28} style={{ opacity: pop(frame, 140), transform: `translateY(${interpolate(pop(frame, 140), [0, 1], [60, 0])}px)`, display: "flex", flexDirection: "column", padding: "40px 38px", border: `2px solid ${COLORS.cobalt}`, boxShadow: "0 0 60px rgba(29,99,255,0.35)" }}>
            <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 700, color: COLORS.ice, letterSpacing: "0.15em" }}>SCALE</div>
            <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 800, color: "#fff", margin: "12px 0 6px" }}>For serious growth</div>
            <div style={{ fontFamily: FONT, fontSize: 23, color: "rgba(255,255,255,0.65)", lineHeight: 1.55, marginBottom: 22 }}>
              Dominate your market. Systematically.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontFamily: FONT, fontSize: 24, color: "#fff" }}>
              <div>☁️ 1 cloud machine · 24/7</div>
              <div>🚀 Senior GTM engineers</div>
              <div>📈 Full-funnel growth engine</div>
            </div>
            <div style={{ marginTop: "auto", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 999, background: GRADIENT, fontFamily: FONT, fontWeight: 800, fontSize: 19, color: "#fff" }}>MOST POPULAR</div>
          </GlassCard>
        </div>
        <div style={{ marginTop: 40, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: "#fff", opacity: pop(frame, 300) }}>
          No hardware. No hiring. No overhead. <span style={gradText}>Just results.</span>
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};

/* ================= S7 — OUTRO (420f / 7s) ================= */
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const logoIn = pop(frame, 20, { damping: 14, stiffness: 170 });
  return (
    <SceneWrap duration={420}>
      <GlowBackground mode="dark" />
      <AbsoluteFill style={{ ...center, opacity: pop(frame, 80) }}>
        {ICONS.slice(0, 16).map((name, i) => {
          const a = (i / 16) * Math.PI * 2 + frame * 0.005;
          const r = 500;
          return (
            <div key={name} style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r * 0.5}px))` }}>
              <Icon name={name} size={48} bg="rgba(29,99,255,0.12)" />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={center}>
        <div style={{ transform: `scale(${interpolate(logoIn, [0, 1], [0.7, 1])})`, opacity: logoIn }}>
          <Img src={staticFile("logo.png")} style={{ width: 130, height: 130, objectFit: "contain", filter: "drop-shadow(0 0 40px rgba(29,99,255,0.7))" }} />
        </div>
        <div style={{ fontFamily: FONT, fontSize: 84, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 14, color: "#FFFFFF", textShadow: "0 0 40px rgba(147,197,253,0.5)", opacity: logoIn }}>
          ZOOLIBOTS
        </div>
        <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22, opacity: pop(frame, 110), textShadow: "0 0 24px rgba(147,197,253,0.4)" }}>
          One machine. One team. <span style={{ color: COLORS.ice }}>Your business, 24/7.</span>
        </div>
        <div style={{ marginTop: 40, display: "flex", gap: 26, alignItems: "center", opacity: pop(frame, 190) }}>
          <div style={{ padding: "14px 32px", borderRadius: 14, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(147,197,253,0.35)", fontFamily: "ui-monospace, monospace", fontSize: 27, color: "#FFFFFF" }}>
            $ zoolibots
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#FFFFFF" }}>
            Start <span style={{ color: COLORS.ice }}>free</span>
          </div>
        </div>
      </AbsoluteFill>
    </SceneWrap>
  );
};
