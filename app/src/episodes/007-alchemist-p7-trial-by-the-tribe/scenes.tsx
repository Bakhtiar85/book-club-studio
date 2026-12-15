import React from "react";
import { SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Alchemist } from "../../books/the-alchemist/world";

type SP = SceneProps;

const DesertDay: React.FC<{ t: number; dusk?: boolean }> = ({ t, dusk }) => (
  <>
    <SkyG id={dusk ? "tDuskSky" : "tDaySky"} a={dusk ? "#FF8A6B" : C.skyTop} b={dusk ? "#FFD59A" : "#FFE0A8"} />
    {dusk && <circle cx="860" cy="420" r="120" fill="#FFE07A" />}
    <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
    <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
  </>
);

/** a simple blue-veiled tribesman silhouette — background only, no face */
const Tribesman: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1 }> = ({ x, y, s = 1, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${face * s} ${s})`}>
    <ellipse cy="8" rx="60" ry="12" fill="#000" opacity="0.18" />
    <path d="M-56 -260 Q0 -280 56 -260 L66 0 Q0 14 -66 0 Z" fill="#2E5D9E" stroke="#000" strokeWidth="5" />
    <circle cy="-320" r="54" fill="#2A4A80" stroke="#000" strokeWidth="4" />
    <path d="M-46 -340 Q0 -352 46 -340 L48 -310 Q0 -300 -48 -310 Z" fill="#1F3A66" />
    <circle cx="-14" cy="-322" r="4" fill="#E8DCC4" />
    <circle cx="14" cy="-322" r="4" fill="#E8DCC4" />
  </g>
);

/** 1 — one last lesson: listen to your own heart */
export const SceneJourney: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6.6, 1.0, 1.06)} cy={1300}>
    <DesertDay t={t} />
    <g transform="translate(340 1470) scale(1.05)">
      <Santiago face={1} staff={false} />
    </g>
    <g transform="translate(700 1460) scale(1.05)">
      <Alchemist face={-1} />
    </g>
    <Glow x={340} y={1280} r={90} o={0.4 + 0.1 * Math.sin(t * 3)} />
  </Frame>
);

/** 2 — surrounded: armed tribesmen suspect them as spies */
export const SceneCaptured: React.FC<SP> = ({ t, lt, s0 }) => {
  const tSurround = at("surround", 3) - s0;
  const close = pop(lt, tSurround - 0.4, 0.8);
  return (
    <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.1)} cy={1300}>
      <DesertDay t={t} dusk />
      <g transform="translate(540 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;
        const dist = lerp(close, 0, 1, 520, 260);
        const x = 540 + Math.cos(angle) * dist;
        const y = 1470 + Math.sin(angle) * 90;
        return <Tribesman key={i} x={x} y={y} s={0.75} face={Math.cos(angle) > 0 ? -1 : 1} />;
      })}
    </Frame>
  );
};

/** 3 — the alchemist's wild claim, inside the chief's tent */
export const SceneWindChallenge: React.FC<SP> = ({ t, lt, s0 }) => {
  const tWind = at("wind", 4) - s0;
  const gust = pop(lt, tWind - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.05)} cy={1300}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#5B2E3A" />
      <path d="M-300 1500 Q540 1350 1400 1500 L1400 2300 L-300 2300 Z" fill="#7A3E4E" />
      <ellipse cx="540" cy="1520" rx="620" ry="90" fill="#8E2F3E" stroke="#2A1A12" strokeWidth="6" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${160 + i * 190} 760)`}>
          <Glow x={0} y={0} r={60} o={0.6} />
          <circle cy="-50" r="14" fill="#FFE07A" />
        </g>
      ))}
      <g transform="translate(300 1460) scale(0.9)">
        <Tribesman face={1} />
      </g>
      <g transform="translate(760 1470) scale(1.05)">
        <Alchemist face={-1} />
      </g>
      <g transform="translate(540 1500) scale(1)">
        <Santiago face={1} staff={false} />
      </g>
      {gust > 0 && (
        <SparkleField t={t} n={10} x={450} y={1300} w={300} h={200} seed={70} size={16} o={gust * 0.8} color="#C9C9E8" />
      )}
    </Frame>
  );
};

/** 4 — terrified, Santiago has no idea how */
export const SceneFear: React.FC<SP> = ({ t, lt, s0 }) => {
  const tFear = at("terrified", 5) - s0;
  const shake = lt > tFear && lt < tFear + 0.5;
  return (
    <Frame cy={1300}>
      <SkyG id="fearSky" a="#120F33" b="#2B2650" />
      <SparkleField t={t} n={20} x={0} y={0} w={1080} h={900} seed={44} size={6} color="#FFFBE0" />
      <rect x="-300" y="1240" width="1680" height="680" fill="#2B2650" />
      <g transform={`translate(${340 + (shake ? Math.sin(t * 40) * 6 : 0)} 1470) scale(1.1)`}>
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(700 1460) scale(1.05)">
        <Alchemist face={-1} />
      </g>
    </Frame>
  );
};

/** 5 — on the third day, Santiago becomes the wind */
export const SceneBecomesWind: React.FC<SP> = ({ t, lt, s0 }) => {
  const tBecome = at("becomes", 6) - s0;
  const storm = pop(lt, tBecome - 0.5, 1.0);
  const fade = lerp(lt, tBecome, tBecome + 0.8, 1, 0.15);
  return (
    <Frame zoom={lerp(lt, 0, 7.5, 1.0, 1.1)} cy={1300}>
      <DesertDay t={t} dusk />
      <g transform="translate(540 1470) scale(1.1)" opacity={fade}>
        <Santiago face={1} staff={false} />
      </g>
      {storm > 0 && (
        <>
          <rect x="-300" y="-300" width="1680" height="2520" fill="#E7C877" opacity={storm * 0.45} />
          {Array.from({ length: 24 }).map((_, i) => {
            const ph = rnd(i + 10);
            const y = 600 + ph * 1100;
            const sweep = ((t * (260 + ph * 200) + i * 90) % 1400) - 200;
            return (
              <path
                key={i}
                d={`M${sweep} ${y} Q${sweep + 70} ${y - 20} ${sweep + 140} ${y}`}
                stroke="#FFFFFF" strokeWidth={4 + ph * 5} fill="none" opacity={storm * (0.3 + 0.3 * ph)} strokeLinecap="round"
              />
            );
          })}
          <SparkleField t={t} n={14} x={200} y={700} w={700} h={500} seed={81} size={14} o={storm * 0.7} color="#FFF4C2" />
        </>
      )}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  journey: SceneJourney,
  captured: SceneCaptured,
  wind_challenge: SceneWindChallenge,
  fear: SceneFear,
  becomes_wind: SceneBecomesWind,
};
