import React from "react";
import { Easing } from "remotion";
import { Cloud, House, SparkleField, Glow, Sparkle, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Guide } from "../../books/the-alchemist/world";

type SP = SceneProps;

/** a simple market stall: striped awning over a table of goods */
const Stall: React.FC<{ x: number; y: number; s?: number; c1: string; c2: string; seed: number }> = ({ x, y, s = 1, c1, c2, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 L-110 -140 L110 -140 L110 0 Z" fill="none" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M${-110 + i * 37} -140 L${-110 + i * 37 + 18} -200 L${-110 + i * 37 + 37} -200 L${-110 + i * 37 + 37} -140 Z`} fill={i % 2 ? c1 : c2} stroke="#2A1A12" strokeWidth="4" />
    ))}
    <rect x="-116" y="-145" width="232" height="14" fill="#2A1A12" />
    <rect x="-100" y="-20" width="200" height="40" rx="6" fill="#8A5A3A" stroke="#2A1A12" strokeWidth="5" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-70 + i * 48} cy={-38} r={16 + rnd(seed + i) * 10} fill={[c1, c2, "#9DBA5E", "#FF8A6B"][(seed + i) % 4]} stroke="#2A1A12" strokeWidth="3" />
    ))}
    <rect x="-108" y="-20" width="12" height="120" fill="#6B3A1E" />
    <rect x="96" y="-20" width="12" height="120" fill="#6B3A1E" />
  </g>
);

/** faint background crowd — simple silhouettes, never detailed */
const Crowd: React.FC<{ y: number; n: number; seed: number }> = ({ y, n, seed }) => (
  <>
    {Array.from({ length: n }).map((_, i) => {
      const x = 60 + (i * 1080) / n + rnd(seed + i) * 60;
      const h = 110 + rnd(seed + i + 9) * 50;
      return (
        <g key={i} opacity="0.55">
          <ellipse cx={x} cy={y + 4} rx={h * 0.22} ry="8" fill="#000" opacity="0.15" />
          <rect x={x - h * 0.16} y={y - h} width={h * 0.32} height={h} rx={h * 0.14} fill={["#D9644A", "#3F6FB5", "#9DBA5E", "#E8B23A"][(seed + i) % 4]} />
          <circle cx={x} cy={y - h - 20} r={h * 0.17} fill="#C98E66" />
        </g>
      );
    })}
  </>
);

const MarketBG: React.FC<{ t: number }> = ({ t }) => (
  <>
    <SkyG id="mSky" a="#7FD0FF" b="#FFE0A8" />
    <Cloud x={160 + t * 6} y={260} s={0.8} />
    <Cloud x={820 - t * 4} y={210} s={0.6} />
    <House x={160} y={1250} w={260} h={420} tint="#F7E0B0" dome />
    <House x={480} y={1270} w={230} h={380} tint="#FFE9C2" />
    <House x={800} y={1260} w={260} h={400} tint="#F2D9A0" dome />
    <rect x="-300" y="1240" width="1680" height="680" fill="#E7C877" />
    <rect x="-300" y="1240" width="1680" height="24" fill="#D9B45E" />
  </>
);

/** 1 — arriving, overwhelmed by Tangier */
export const SceneMarket: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 5.5, 1.0, 1.08)} cy={1300}>
    <MarketBG t={t} />
    <Crowd y={1460} n={6} seed={11} />
    <Stall x={230} y={1520} c1="#D9644A" c2="#FFFFFF" seed={2} />
    <Stall x={850} y={1500} c1="#3F6FB5" c2="#E8B23A" seed={5} />
    <g transform="translate(540 1500) scale(1.15)">
      <Santiago face={1} />
    </g>
  </Frame>
);

/** 2 — the friendly guide offers to help, Santiago hands over his money */
export const SceneGuide: React.FC<SP> = ({ t, lt, s0 }) => {
  const tMoney = at("money", 3) - s0;
  const give = pop(lt, tMoney - 0.3, 0.5);
  return (
    <Frame zoom={lerp(lt, 0, 6.9, 1.0, 1.06)} cy={1300}>
      <MarketBG t={t} />
      <Crowd y={1470} n={4} seed={23} />
      <g transform="translate(360 1500) scale(1.1)">
        <Santiago face={1} wave={lt < tMoney ? 0 : lt - tMoney} />
      </g>
      <g transform="translate(740 1500) scale(1.1)">
        <Guide t={t} face={-1} friendly={1} />
      </g>
      {give > 0 && (
        <g transform={`translate(${lerp(give, 0, 1, 420, 640)} ${1430 - Math.sin(give * Math.PI) * 60}) scale(${0.6 + give * 0.4})`}>
          <circle r="42" fill="url(#glowG)" />
          <path d="M-30 10 Q-30 -26 0 -26 Q30 -26 30 10 Q30 30 0 30 Q-30 30 -30 10 Z" fill="#8A5A3A" stroke="#2A1A12" strokeWidth="4" />
          <circle cx="-6" cy="-6" r="9" fill="#FFC93C" stroke="#2A1A12" strokeWidth="2" />
          <circle cx="10" cy="4" r="9" fill="#FFC93C" stroke="#2A1A12" strokeWidth="2" />
        </g>
      )}
    </Frame>
  );
};

/** 3 — he turns around: the guide, and the money, are gone */
export const SceneRobbed: React.FC<SP> = ({ t, lt, s0 }) => {
  const tGone = at("disappears", 4) - s0;
  const fade = lerp(lt, tGone - 0.6, tGone, 1, 0);
  const turn = lerp(lt, tGone - 0.5, tGone + 0.1, 1, -1, Easing.inOut(Easing.quad));
  return (
    <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.1)} cy={1300}>
      <MarketBG t={t} />
      <Crowd y={1470} n={5} seed={31} />
      <Stall x={840} y={1500} c1="#E8B23A" c2="#9DBA5E" seed={7} />
      <g transform={`translate(360 1500) scale(1.1 1) scale(${turn} 1)`}>
        <Santiago face={1} />
      </g>
      {fade > 0.02 && (
        <g transform="translate(740 1500) scale(1.1)" opacity={fade}>
          <Guide t={t} face={-1} friendly={-1} />
        </g>
      )}
      {fade < 0.6 && (
        <SparkleField t={t} n={10} x={660} y={1250} w={180} h={200} seed={40} size={16} color="#FFFFFF" o={0.5 - fade * 0.4} />
      )}
    </Frame>
  );
};

/** 4 — alone at night, he weeps, then finds comfort in the two stones */
export const SceneAlone: React.FC<SP> = ({ t, lt, s0 }) => {
  const tStones = at("stones", 5) - s0;
  const glow = pop(lt, tStones - 0.2, 0.6);
  return (
    <Frame cy={1300}>
      <SkyG id="aSky" a="#1A1F5C" b="#3A3A7A" />
      <SparkleField t={t} n={30} x={0} y={0} w={1080} h={1100} seed={60} size={6} color="#FFFBE0" />
      <House x={160} y={1250} w={260} h={420} tint="#2E2A50" dome />
      <House x={480} y={1270} w={230} h={380} tint="#352F58" />
      <House x={800} y={1260} w={260} h={400} tint="#2E2A50" dome />
      <rect x="-300" y="1240" width="1680" height="680" fill="#2A2650" />
      <rect x="-300" y="1240" width="1680" height="24" fill="#201C40" />
      <g transform="translate(540 1500) scale(1.15)">
        <Santiago face={1} />
      </g>
      {glow > 0 && (
        <g transform="translate(540 1430)">
          <Glow x={0} y={0} r={120} o={glow * 0.8} />
          <circle cx={-18} cy={0} r="16" fill="#2A1A12" stroke="#FFFDF3" strokeWidth="3" opacity={glow} />
          <circle cx={18} cy={6} r="16" fill="#FFFDF3" stroke="#2A1A12" strokeWidth="3" opacity={glow} />
        </g>
      )}
    </Frame>
  );
};

/** 5 — morning: he decides to be an adventurer, not a victim */
export const SceneResolve: React.FC<SP> = ({ t, lt, s0 }) => {
  const tAdv = at("adventurer", 6) - s0;
  const rise = pop(lt, tAdv - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.07)} cy={1300}>
      <SkyG id="rSky" a="#FFB86B" b="#FFE9B0" />
      <circle cx="840" cy="1000" r={150 + rise * 20} fill="#FFE07A" />
      <circle cx="840" cy="1000" r="230" fill="url(#glowG)" opacity="0.6" />
      <House x={160} y={1250} w={260} h={420} tint="#F7E0B0" dome />
      <House x={480} y={1270} w={230} h={380} tint="#FFE9C2" />
      <rect x="-300" y="1240" width="1680" height="680" fill="#E7C877" />
      <rect x="-300" y="1240" width="1680" height="24" fill="#D9B45E" />
      <Stall x={820} y={1500} c1="#D9644A" c2="#E8B23A" seed={9} />
      <g transform="translate(400 1500) scale(1.15)">
        <Santiago face={1} staff wave={lt > tAdv ? lt - tAdv : 0} />
      </g>
      {rise > 0 && Array.from({ length: 6 }).map((_, i) => (
        <Sparkle key={i} x={400 + Math.cos(i * 1.1) * 150 * rise} y={1250 - Math.sin(i * 1.3) * 120 * rise} r={14 + 6 * Math.sin(t * 4 + i)} o={rise} color="#FFE9A8" />
      ))}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  market: SceneMarket,
  guide: SceneGuide,
  robbed: SceneRobbed,
  alone: SceneAlone,
  resolve: SceneResolve,
};
