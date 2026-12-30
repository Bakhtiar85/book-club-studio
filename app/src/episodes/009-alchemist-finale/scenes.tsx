import React from "react";
import { SparkleField, Glow, Bird, House, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, OldKing, Sheep, Alchemist, Pyramids, Church } from "../../books/the-alchemist/world";

type SP = SceneProps;

const NightHills: React.FC<{ t: number }> = ({ t }) => (
  <>
    <SkyG id="finaleNight" a="#1A1F5C" b="#3A3690" />
    <SparkleField t={t} n={22} x={0} y={0} w={1080} h={700} seed={91} size={6} color="#FFFBE0" />
    <path d="M-300 1500 Q200 1300 600 1420 Q900 1500 1400 1380 L1400 2300 L-300 2300 Z" fill="#2E3A66" />
    <path d="M-300 1500 Q200 1300 600 1420 Q900 1500 1400 1380" fill="none" stroke="#242E54" strokeWidth="10" />
  </>
);

const DuskDesert: React.FC = () => (
  <>
    <SkyG id="finaleDusk" a="#FF8A6B" b="#FFD59A" />
    <circle cx="860" cy="420" r="120" fill="#FFE07A" />
    <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
    <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
  </>
);

/** 1 — a shepherd, his sheep, and an old king's wisdom */
export const SceneRecapStart: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 5.5, 1.0, 1.05)} cy={1300}>
    <NightHills t={t} />
    <g transform="translate(420 1480) scale(1.05)">
      <Santiago face={1} />
    </g>
    <g transform="translate(300 1560) scale(0.55)">
      <Sheep t={t} ph={1} face={1} />
    </g>
    <g transform="translate(760 1540) scale(0.6)">
      <Sheep t={t} ph={2} face={-1} />
    </g>
    <Glow x={780} y={1280} r={140} o={0.4 + 0.1 * Math.sin(t * 3)} />
    <g transform="translate(780 1470) scale(0.85)">
      <OldKing t={t} />
    </g>
  </Frame>
);

/** 2 — Tangier's loss, the crystal shop's rise, the caravan across the Sahara */
export const SceneRecapJourney: React.FC<SP> = ({ t, lt, s0 }) => {
  const tRebuilt = at("rebuilt", 3) - s0;
  const rebuilt = pop(lt, tRebuilt - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.06)} cy={1300}>
      <SkyG id="finaleTown" a={C.skyTop} b="#FFE0A8" />
      <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
      <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
      <House x={200} y={1500} w={220} h={260} door />
      <House x={880} y={1500} w={200} h={230} dome tint="#F7D9A0" />
      <g transform="translate(540 1470) scale(1.05)">
        <Santiago face={1} walk={lt * 0.4} staff={false} />
      </g>
      {rebuilt > 0 && (
        <g transform="translate(540 1230)" opacity={rebuilt}>
          <path d="M-18 -70 L18 -70 L18 -48 Q34 -30 28 -8 Q22 2 9 2 Q-4 2 -9 -8 Q-16 -30 -18 -48 Z" fill="#BFE4FF" fillOpacity="0.8" stroke="#2A1A12" strokeWidth="4" />
          <Glow x={0} y={-30} r={60} o={0.5} />
        </g>
      )}
    </Frame>
  );
};

/** 3 — the oasis, the hawks' warning, and the alchemist's reveal */
export const SceneRecapOasis: React.FC<SP> = ({ t, lt, s0 }) => {
  const tDanger = at("danger", 4) - s0;
  const alarmed = pop(lt, tDanger - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 6.8, 1.0, 1.05)} cy={1300}>
      <SkyG id="finaleOasis" a="#5EC8FF" b="#9FE0E8" />
      <rect x="-300" y="1240" width="1680" height="680" fill="#D9B46A" />
      <rect x="-300" y="1240" width="1680" height="24" fill="#C79A4A" />
      <ellipse cx="540" cy="1480" rx="420" ry="60" fill="#6FC8E0" opacity="0.6" />
      {alarmed > 0 && (
        <>
          <Bird x={360} y={300 - alarmed * 40} t={t} s={1.3} />
          <Bird x={540} y={260 - alarmed * 40} t={t} s={1.1} />
          <Bird x={720} y={310 - alarmed * 40} t={t} s={1.3} />
        </>
      )}
      <g transform="translate(360 1460) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(720 1460) scale(1.05)">
        <Alchemist face={-1} />
      </g>
    </Frame>
  );
};

/** 4 — turned into the wind, then watched the alchemist turn lead into gold */
export const SceneRecapWindGold: React.FC<SP> = ({ t, lt, s0 }) => {
  const tWind = at("wind", 5) - s0;
  const storm = pop(lt, tWind - 0.3, 0.8);
  return (
    <Frame zoom={lerp(lt, 0, 6.7, 1.0, 1.08)} cy={1300}>
      <DuskDesert />
      <g transform="translate(360 1470) scale(1.05)" opacity={lerp(lt, tWind, tWind + 0.8, 1, 0.2)}>
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(740 1460) scale(1.05)">
        <Alchemist face={-1} />
      </g>
      {storm > 0 && (
        <>
          {Array.from({ length: 16 }).map((_, i) => {
            const ph = rnd(i + 5);
            const y = 700 + ph * 900;
            const sweep = ((t * (240 + ph * 180) + i * 95) % 1400) - 200;
            return (
              <path
                key={i}
                d={`M${sweep} ${y} Q${sweep + 70} ${y - 18} ${sweep + 140} ${y}`}
                stroke="#FFFFFF" strokeWidth={3 + ph * 4} fill="none" opacity={storm * (0.25 + 0.3 * ph)} strokeLinecap="round"
              />
            );
          })}
          <Glow x={740} y={1300} r={90} o={storm * 0.5} />
        </>
      )}
    </Frame>
  );
};

/** 5 — beneath the sycamore, the treasure, exactly where his heart said */
export const SceneRecapTreasure: React.FC<SP> = ({ t, lt, s0 }) => {
  const tFound = at("found", 6) - s0;
  const found = pop(lt, tFound - 0.3, 0.7);
  return (
    <Frame zoom={lerp(lt, 0, 7.9, 1.0, 1.05)} cy={1300}>
      <Church t={t} />
      <g transform="translate(480 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(900 820) scale(0.4)" opacity={0.7}>
        <Pyramids />
      </g>
      {found > 0 && (
        <g transform="translate(680 1500)" opacity={found}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={-50 + i * 26} cy={-14 - rnd(i) * 10} r="13" fill="#FFC93C" stroke="#C9951F" strokeWidth="2" />
          ))}
          <Glow x={0} y={-10} r={120} o={0.4 + 0.15 * Math.sin(t * 3)} />
        </g>
      )}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  recap_start: SceneRecapStart,
  recap_journey: SceneRecapJourney,
  recap_oasis: SceneRecapOasis,
  recap_wind_gold: SceneRecapWindGold,
  recap_treasure: SceneRecapTreasure,
};
