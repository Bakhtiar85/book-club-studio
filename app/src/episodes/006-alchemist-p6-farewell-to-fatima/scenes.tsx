import React from "react";
import { Palm, SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Fatima, Alchemist } from "../../books/the-alchemist/world";

type SP = SceneProps;

const DesertNight: React.FC<{ t: number }> = ({ t }) => (
  <>
    <SkyG id="fNightSky" a="#120F33" b="#2B2650" />
    <SparkleField t={t} n={26} x={0} y={0} w={1080} h={900} seed={41} size={6} color="#FFFBE0" />
    <circle cx="860" cy="340" r="80" fill="#FFF1C2" />
    <rect x="-300" y="1240" width="1680" height="680" fill="#2B2650" />
    <rect x="-300" y="1240" width="1680" height="24" fill="#201C40" />
  </>
);

const DesertDay: React.FC<{ t: number }> = ({ t }) => (
  <>
    <SkyG id="fDaySky" a={C.skyTop} b="#FFE0A8" />
    <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
    <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
  </>
);

/** 1 — welcomed into the alchemist's tent for food and wine */
export const SceneAlchemistTent: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 7, 1.0, 1.06)} cy={1300}>
    <DesertNight t={t} />
    {/* the tent interior, a simple warm triangle of fabric */}
    <path d="M-200 1240 L540 600 L1280 1240 Z" fill="#5B2E3A" stroke="#000" strokeWidth="6" />
    <path d="M-100 1240 L540 720 L1180 1240 Z" fill="#7A3E4E" />
    <g transform="translate(540 1050)">
      <Glow x={0} y={0} r={160} o={0.7} />
      <ellipse cy="40" rx="60" ry="14" fill="#2A1A12" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-10 + i * 10} 10 Q${-16 + i * 10} -30 ${-10 + i * 10} -60`} stroke="#FFE07A" strokeWidth="6" fill="none" opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />
      ))}
    </g>
    <g transform="translate(360 1470) scale(1.05)">
      <Santiago face={1} wave={Math.sin(lt * 2) * 0.1} staff={false} />
    </g>
    <g transform="translate(720 1460) scale(1.05)">
      <Alchemist face={-1} />
    </g>
  </Frame>
);

/** 2 — the alchemist grabs a venomous cobra bare-handed: life in the desert */
export const SceneSnakeOmen: React.FC<SP> = ({ t, lt, s0 }) => {
  const tGrab = at("grabs", 3) - s0;
  const shock = pop(lt, tGrab - 0.2, 0.4);
  const coil = lerp(lt, tGrab, tGrab + 1.2, 0, 1);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.08)} cy={1300}>
      <DesertDay t={t} />
      <g transform="translate(360 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(700 1500) scale(1.05) rotate(18)">
        <Alchemist face={-1} falcon={false} />
      </g>
      {coil > 0 && (
        <g transform="translate(780 1560)">
          <path
            d={`M0 0 Q${30 * coil} ${-20 - 10 * Math.sin(t * 6)} 0 ${-40 * coil} Q${-30 * coil} ${-60} 10 ${-80 * coil}`}
            stroke="#3E8A6E" strokeWidth="16" fill="none" strokeLinecap="round"
          />
          <circle cx="10" cy={-80 * coil} r="12" fill="#3E8A6E" stroke="#000" strokeWidth="3" />
        </g>
      )}
      {shock > 0 && (
        <g transform={`translate(700 1360) scale(${shock})`}>
          <circle r="50" fill="#FFFFFF" stroke="#2A1A12" strokeWidth="6" />
          <text y="18" textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize="56" fill="#E2504F">!</text>
        </g>
      )}
    </Frame>
  );
};

/** 3 — the alchemist offers to guide him; Santiago wants to stay for Fatima */
export const SceneGuideOffer: React.FC<SP> = ({ t, lt, s0 }) => {
  const tFatima = at("Fatima", 4) - s0;
  const glow = pop(lt, tFatima - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.05)} cy={1300}>
      <DesertDay t={t} />
      <Palm x={900} y={1440} s={0.8} t={t} ph={0} />
      <g transform="translate(340 1470) scale(1.05)">
        <Santiago face={1} wave={0.2 + Math.sin(lt * 2) * 0.1} staff={false} />
      </g>
      <g transform="translate(680 1460) scale(1.05)">
        <Alchemist face={-1} />
      </g>
      {glow > 0 && (
        <g transform="translate(340 1150)" opacity={glow}>
          <Glow x={0} y={0} r={110} o={0.7} />
          <SparkleField t={t} n={6} x={-90} y={-90} w={180} h={160} seed={51} size={12} o={glow} color="#FFD9E8" />
        </g>
      )}
    </Frame>
  );
};

/** 4 — "Love never keeps a man from his Personal Legend" */
export const SceneAlchemistWarning: React.FC<SP> = ({ t, lt, s0 }) => {
  const tLegend = at("Legend", 5) - s0;
  const ban = pop(lt, tLegend - 0.2, 0.55);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.06)} cy={1300}>
      <DesertNight t={t} />
      <g transform="translate(680 1470) scale(1.1)">
        <Alchemist face={-1} />
      </g>
      <g transform="translate(340 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      {ban > 0 && (
        <g transform={`translate(540 850) scale(${ban}) rotate(-2)`}>
          <Glow x={0} y={0} r={300} o={0.85} />
          <path d="M-360 -60 L360 -60 L400 0 L360 60 L-360 60 L-400 0 Z" fill="#E2504F" />
          <text y="18" textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize="58" fill="#FFF3C4" letterSpacing="2">PERSONAL LEGEND</text>
        </g>
      )}
    </Frame>
  );
};

/** 5 — before dawn, the farewell to Fatima */
export const SceneFarewellFatima: React.FC<SP> = ({ t, lt, s0 }) => {
  const tPromise = at("promises", 6) - s0;
  const glow = pop(lt, tPromise - 0.3, 0.7);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.06)} cy={1300}>
      <DesertNight t={t} />
      <Palm x={180} y={1420} s={0.8} t={t} ph={0} />
      <Palm x={900} y={1440} s={0.9} t={t} ph={1} />
      <g transform="translate(420 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(640 1480) scale(1.05)">
        <Fatima face={-1} />
      </g>
      {glow > 0 && (
        <>
          <Glow x={530} y={1250} r={200} o={glow * 0.7} />
          <SparkleField t={t} n={10} x={420} y={1140} w={220} h={180} seed={61} size={14} o={glow} color="#FFD9E8" />
        </>
      )}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  alchemist_tent: SceneAlchemistTent,
  snake_omen: SceneSnakeOmen,
  guide_offer: SceneGuideOffer,
  alchemist_warning: SceneAlchemistWarning,
  farewell_fatima: SceneFarewellFatima,
};
