import React from "react";
import { Cloud, Bird, Palm, SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Fatima } from "../../books/the-alchemist/world";

type SP = SceneProps;

const OasisBG: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk }) => (
  <>
    <SkyG id={dusk ? "oDuskSky" : "oDaySky"} a={dusk ? "#FF8A6B" : C.skyTop} b={dusk ? "#FFD59A" : "#FFE0A8"} />
    {!dusk && <Cloud x={160 + t * 5} y={240} s={0.7} o={0.8} />}
    {dusk && <circle cx="860" cy="420" r="130" fill="#FFE07A" />}
    <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
    <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
    <Palm x={150} y={1420} s={0.8} t={t} ph={0} />
    <Palm x={900} y={1440} s={0.9} t={t} ph={1} />
  </>
);

const Well: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy="8" rx="100" ry="18" fill="#000" opacity="0.15" />
    <ellipse cy="-20" rx="90" ry="26" fill="#8A7256" stroke="#2A1A12" strokeWidth="6" />
    <path d="M-90 -20 L-90 -70 L90 -70 L90 -20" fill="none" stroke="#2A1A12" strokeWidth="6" />
    <rect x="-90" y="-80" width="180" height="20" rx="8" fill="#6B4A2E" stroke="#2A1A12" strokeWidth="5" />
    <ellipse cy="-18" rx="70" ry="18" fill="#3F6FB5" />
  </g>
);

/** 1 — falling in love at the oasis well */
export const SceneFatimaWell: React.FC<SP> = ({ t, lt, s0 }) => {
  const tLove = at("love", 2) - s0;
  const glow = pop(lt, tLove - 0.3, 0.7);
  return (
    <Frame zoom={lerp(lt, 0, 6, 1.0, 1.07)} cy={1300}>
      <OasisBG t={t} />
      <Well x={900} y={1520} />
      <g transform="translate(300 1470) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(560 1480) scale(1.05)">
        <Fatima face={-1} />
      </g>
      {glow > 0 && (
        <>
          <Glow x={430} y={1280} r={180} o={glow * 0.7} />
          <SparkleField t={t} n={8} x={350} y={1180} w={180} h={160} seed={33} size={14} o={glow} color="#FFD9E8" />
        </>
      )}
    </Frame>
  );
};

/** 2 — Fatima tells him to keep chasing his treasure */
export const SceneFatimaBlessing: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.06)} cy={1300}>
    <OasisBG t={t} dusk />
    <Well x={780} y={1520} />
    <g transform="translate(360 1470) scale(1.1)">
      <Santiago face={1} wave={Math.sin(lt * 2) * 0.1} staff={false} />
    </g>
    <g transform="translate(600 1480) scale(1.05)">
      <Fatima face={-1} />
    </g>
  </Frame>
);

/** 3 — watching the hawks, a sudden vision */
export const SceneHawksVision: React.FC<SP> = ({ t, lt, s0 }) => {
  const tVision = at("vision", 4) - s0;
  const flash = pop(lt, tVision - 0.2, 0.3);
  const fade = lerp(lt, tVision + 0.1, tVision + 0.9, 1, 0);
  return (
    <Frame cy={1300}>
      <SkyG id="hSky" a="#FF8A6B" b="#FFD59A" />
      <circle cx="540" cy="500" r="130" fill="#FFE07A" opacity="0.8" />
      <rect x="-300" y="1240" width="1680" height="680" fill={C.sandDark} />
      <Bird x={420 + Math.sin(t) * 30} y={420} t={t} s={1.4} />
      <Bird x={680 - Math.sin(t * 1.3) * 30} y={480} t={t + 1} s={1.4} />
      <g transform="translate(540 1470) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      {flash > 0 && fade > 0 && (
        <g opacity={Math.min(flash, fade)}>
          <rect x="-300" y="-300" width="1680" height="2520" fill="#E2504F" opacity="0.25" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${440 + i * 70} 760) scale(0.5)`}>
              <path d="M-20 60 L-10 -40 L10 -40 L20 60 Z" fill="#2A1A12" />
              <path d="M-26 -40 L0 -70 L26 -40 Z" fill="#2A1A12" />
            </g>
          ))}
        </g>
      )}
    </Frame>
  );
};

/** 4 — warning the tribal chieftains inside their grand tent */
export const SceneChieftain: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6, 1.0, 1.05)} cy={1300}>
    <rect x="-300" y="-300" width="1680" height="2520" fill="#5B2E3A" />
    <path d="M-300 1500 Q540 1350 1400 1500 L1400 2300 L-300 2300 Z" fill="#7A3E4E" />
    <ellipse cx="540" cy="1520" rx="620" ry="90" fill="#8E2F3E" stroke="#2A1A12" strokeWidth="6" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${160 + i * 190} 760)`}>
        <Glow x={0} y={0} r={60} o={0.6} />
        <rect x="-8" y="-40" width="16" height="40" fill="#E8B23A" stroke="#2A1A12" strokeWidth="3" />
        <circle cy="-50" r="14" fill="#FFE07A" />
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${340 + i * 220} 1460) scale(0.85)`}>
        <ellipse cy="10" rx="80" ry="14" fill="#000" opacity="0.2" />
        <path d="M-70 0 Q0 -20 70 0 L80 -140 Q0 -160 -80 -140 Z" fill={["#E8B23A", "#5B3A8A", "#3E8A6E"][i]} stroke="#2A1A12" strokeWidth="5" />
        <circle cy="-200" r="55" fill="#C98E66" stroke="#2A1A12" strokeWidth="4" />
        <path d="M-55 -230 Q0 -250 55 -230" stroke="#FFFFFF" strokeWidth="18" fill="none" />
      </g>
    ))}
    <g transform="translate(860 1480) scale(1.1)">
      <Santiago face={-1} wave={Math.sin(lt * 2.5) * 0.2 + 0.3} staff={false} />
    </g>
  </Frame>
);

/** 5 — the masked horseman tests him; the alchemist appears */
export const SceneAlchemistAppears: React.FC<SP> = ({ t, lt, s0 }) => {
  const tAlch = at("alchemist", 6) - s0;
  const rear = pop(lt, tAlch - 0.5, 0.6);
  const dust = lerp(lt, tAlch - 0.6, tAlch, 0, 1);
  return (
    <Frame zoom={lerp(lt, 0, 6, 1.0, 1.1)} cy={1300}>
      <SkyG id="aNightSky" a="#120F33" b="#2B2650" />
      <SparkleField t={t} n={30} x={0} y={0} w={1080} h={900} seed={90} size={6} color="#FFFBE0" />
      <circle cx="860" cy="340" r="80" fill="#FFF1C2" />
      <path d="M-300 1200 Q200 1080 600 1180 Q900 1120 1400 1200 L1400 2300 L-300 2300 Z" fill="#2B2650" />
      {dust > 0 && <SparkleField t={t} n={14} x={400} y={1300} w={400} h={200} seed={95} size={10} o={dust * 0.5} color="#C9C9E8" />}
      <g transform="translate(360 1470) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform={`translate(${760 - rear * 20} ${1420 - rear * 30}) scale(${1.1 + rear * 0.1})`}>
        {/* rearing horse, mostly silhouette */}
        <path d="M-120 20 Q-150 -120 -60 -180 Q0 -260 60 -200 Q120 -230 110 -140 Q140 -80 90 20 Z" fill="#1A1620" stroke="#000" strokeWidth="4" />
        <path d="M60 -200 Q110 -260 140 -320 L160 -300 Q130 -240 90 -190 Z" fill="#1A1620" stroke="#000" strokeWidth="4" />
        {/* masked rider */}
        <g transform="translate(10 -260)">
          <path d="M-40 60 Q-50 -20 0 -40 Q50 -20 40 60 Z" fill="#14121C" stroke="#000" strokeWidth="4" />
          <circle cy="-60" r="32" fill="#1A1620" stroke="#000" strokeWidth="4" />
          <rect x="-14" y="-70" width="28" height="10" fill="#FFFFFF" opacity="0.85" />
          {rear > 0.5 && (
            <path d="M30 -20 L120 -90" stroke="#C9C9D8" strokeWidth="6" strokeLinecap="round" opacity={lerp(rear, 0.5, 1, 0, 1)} />
          )}
        </g>
      </g>
      {dust > 0.4 && (
        <rect x="-300" y="-300" width="1680" height="2520" fill="#FFFFFF" opacity={lerp(dust, 0.4, 1, 0, 0.12)} />
      )}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  fatima_well: SceneFatimaWell,
  fatima_blessing: SceneFatimaBlessing,
  hawks_vision: SceneHawksVision,
  chieftain: SceneChieftain,
  alchemist_appears: SceneAlchemistAppears,
};
