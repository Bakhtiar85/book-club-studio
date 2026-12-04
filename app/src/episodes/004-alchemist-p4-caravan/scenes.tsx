import React from "react";
import { Cloud, Sun, Palm, SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Englishman } from "../../books/the-alchemist/world";

type SP = SceneProps;

/** a simple camel silhouette, no face — built to Santiago's own scale (feet at 0, ~490 tall) so it reads as a real pack animal beside him */
const Camel: React.FC<{ x: number; y: number; s?: number; t: number; ph?: number }> = ({ x, y, s = 1, t, ph = 0 }) => {
  const bob = Math.sin(t * 1.8 + ph) * 8;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <ellipse cy="10" rx="150" ry="22" fill="#000" opacity="0.18" />
      {/* four legs */}
      <rect x="-120" y="-180" width="26" height="180" rx="12" fill="#C9A26B" stroke="#2A1A12" strokeWidth="5" />
      <rect x="-60" y="-180" width="26" height="180" rx="12" fill="#C9A26B" stroke="#2A1A12" strokeWidth="5" />
      <rect x="40" y="-180" width="26" height="180" rx="12" fill="#D9B98A" stroke="#2A1A12" strokeWidth="5" />
      <rect x="95" y="-180" width="26" height="180" rx="12" fill="#D9B98A" stroke="#2A1A12" strokeWidth="5" />
      {/* body + single hump */}
      <path d="M-140 -170 Q-150 -300 -40 -340 Q20 -420 90 -340 Q160 -310 150 -170 Z" fill="#D9B98A" stroke="#2A1A12" strokeWidth="6" />
      {/* neck + head, reaching forward */}
      <path d="M90 -300 Q170 -330 195 -400 Q212 -442 190 -456 L173 -428 Q163 -388 128 -338 Q108 -308 85 -280 Z" fill="#D9B98A" stroke="#2A1A12" strokeWidth="6" />
      <ellipse cx="188" cy="-438" rx="28" ry="24" fill="#D9B98A" stroke="#2A1A12" strokeWidth="5" />
    </g>
  );
};

const DuneBG: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <>
    <SkyG id={night ? "wNightSky" : "cSky"} a={night ? "#1B1F5E" : C.skyTop} b={night ? "#2B2A5A" : "#FFE0A8"} />
    {!night && <Cloud x={160 + t * 5} y={240} s={0.7} o={0.8} />}
    <path d="M-300 1200 Q200 1080 600 1180 Q900 1120 1400 1200 L1400 2300 L-300 2300 Z" fill={night ? "#2B2650" : C.sand} />
    <path d="M-300 1420 Q300 1340 800 1440 Q1100 1380 1400 1440 L1400 2300 L-300 2300 Z" fill={night ? "#1F1C40" : C.sandDark} />
  </>
);

/** 1 — joining the huge caravan across the Sahara */
export const SceneCaravan: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6, 1.0, 1.08)} cy={1300}>
    <DuneBG t={t} />
    <Sun x={860} y={380} t={t} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Camel key={i} x={120 + i * 190 - lt * 18} y={1360 - (i % 2) * 20} s={0.6 + (i % 2) * 0.15} t={t} ph={i} />
    ))}
    <g transform="translate(540 1460) scale(1.1)">
      <Santiago face={1} staff={false} />
    </g>
  </Frame>
);

/** 2 — meets the Englishman, searching for a legendary alchemist */
export const SceneEnglishman: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.06)} cy={1300}>
    <DuneBG t={t} />
    <Sun x={860} y={380} t={t} />
    <Camel x={840} y={1380} s={0.75} t={t} />
    <g transform="translate(360 1470) scale(1.1)">
      <Santiago face={1} wave={Math.sin(lt * 2) * 0.1 + 0.15} staff={false} />
    </g>
    <Englishman x={700} y={1500} s={1.05} />
  </Frame>
);

/** 3 — the Englishman studies books; Santiago reads the wind and stars instead */
export const SceneOmens: React.FC<SP> = ({ t, lt, s0 }) => {
  const tStars = at("stars", 4) - s0;
  const shine = pop(lt, tStars - 0.3, 0.7);
  return (
    <Frame cy={1300}>
      <SkyG id="oSky" a="#1B1F5E" b="#4B3A9A" />
      <SparkleField t={t} n={26} x={0} y={0} w={1080} h={900} seed={55} size={7} color="#FFFBE0" o={0.5 + shine * 0.5} />
      <path d="M-300 1200 Q200 1080 600 1180 Q900 1120 1400 1200 L1400 2300 L-300 2300 Z" fill="#2B2650" />
      <Englishman x={760} y={1480} s={1.1} reading />
      <g transform="translate(340 1470) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      {shine > 0 && Array.from({ length: 4 }).map((_, i) => (
        <Sparkle key={i} x={340 + Math.cos(i * 1.6) * 110 * shine} y={1280 - Math.sin(i * 1.6) * 120 * shine} r={12 + 5 * Math.sin(t * 4 + i)} o={shine} color="#FFE9A8" />
      ))}
    </Frame>
  );
};

/** 4 — rumors of tribal war; the caravan goes dark */
export const SceneWar: React.FC<SP> = ({ t, lt, s0 }) => {
  const tWar = at("war", 5) - s0;
  const alarm = pop(lt, tWar - 0.2, 0.5);
  return (
    <Frame zoom={lerp(lt, 0, 6, 1.0, 1.05)} cy={1300}>
      <DuneBG t={t} night />
      <SparkleField t={t} n={16} x={0} y={0} w={1080} h={700} seed={62} size={5} color="#C9C9E8" />
      {[0, 1, 2, 3].map((i) => (
        <Camel key={i} x={300 + Math.cos(i * 1.57) * 220} y={1420 + Math.sin(i * 1.57) * 40} s={0.5} t={0} />
      ))}
      <g transform="translate(540 1460) scale(1.05)" opacity={0.9}>
        <Santiago face={1} staff={false} />
      </g>
      {alarm > 0 && (
        <g transform={`translate(540 1200) scale(${alarm})`}>
          <circle r="60" fill="none" stroke="#E2504F" strokeWidth="8" opacity={0.7} />
        </g>
      )}
    </Frame>
  );
};

/** 5 — at last, the oasis of Al-Fayoum */
export const SceneOasis: React.FC<SP> = ({ t, lt, s0 }) => {
  const tMagic = at("magical", 6) - s0;
  const reveal = pop(lt, tMagic - 0.4, 0.8);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.08)} cy={1300}>
      <SkyG id="oasisSky" a="#7FD0FF" b="#FFE0A8" />
      <Sun x={860} y={360} t={t} />
      <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
      <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
      <Palm x={180} y={1460} s={0.9} t={t} ph={0} />
      <Palm x={420} y={1500} s={1.05} t={t} ph={1} />
      <Palm x={860} y={1480} s={0.95} t={t} ph={2} />
      {reveal > 0 && (
        <>
          <Glow x={640} y={1300} r={260} o={reveal * 0.6} />
          <SparkleField t={t} n={10} x={500} y={1200} w={400} h={200} seed={80} size={16} o={reveal} color="#FFF4C2" />
        </>
      )}
      {/* colourful tents */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${640 + i * 70} 1560 L${670 + i * 70} 1480 L${700 + i * 70} 1560 Z`} fill={["#E2504F", "#5B3A8A", "#3E8A6E"][i]} stroke="#2A1A12" strokeWidth="4" />
      ))}
      <g transform="translate(300 1500) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      <Englishman x={520 + lerp(lt, 2, 6, 0, -30)} y={1510} s={1} />
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  caravan: SceneCaravan,
  englishman: SceneEnglishman,
  omens: SceneOmens,
  war: SceneWar,
  oasis: SceneOasis,
};
