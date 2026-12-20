import React from "react";
import { SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, Alchemist, Pyramids, Church } from "../../books/the-alchemist/world";

type SP = SceneProps;

/** stone monastery kitchen, warm firelight — this episode only */
const MonasteryInterior: React.FC<{ glow: number }> = ({ glow }) => (
  <>
    <SkyG id="monWall" a="#3A2E2A" b="#55433A" />
    <rect x="-300" y="1240" width="1680" height="680" fill="#3E322C" />
    <rect x="-300" y="1240" width="1680" height="24" fill="#2A211C" />
    {/* fire pit glow */}
    <Glow x={420} y={1420} r={170} o={0.45 + glow * 0.35} />
    <ellipse cx="420" cy="1460" rx="90" ry="26" fill="#1A0F0A" />
  </>
);

const DesertDay: React.FC<{ dusk?: boolean }> = ({ dusk }) => (
  <>
    <SkyG id={dusk ? "tDuskSky2" : "tDaySky2"} a={dusk ? "#FF8A6B" : C.skyTop} b={dusk ? "#FFD59A" : "#FFE0A8"} />
    {dusk && <circle cx="860" cy="420" r="120" fill="#FFE07A" />}
    <rect x="-300" y="1240" width="1680" height="680" fill={C.sand} />
    <rect x="-300" y="1240" width="1680" height="24" fill={C.sandDark} />
  </>
);

const NightDesert: React.FC<{ t: number }> = ({ t }) => (
  <>
    <SkyG id="nightDesert" a="#120F33" b="#2B2650" />
    <SparkleField t={t} n={26} x={0} y={0} w={1080} h={700} seed={61} size={6} color="#FFFBE0" />
    <circle cx="820" cy="300" r="110" fill="#FFF6D5" />
    <circle cx="862" cy="268" r="92" fill="#2B2650" />
    <rect x="-300" y="1240" width="1680" height="680" fill="#2B2650" />
    <rect x="-300" y="1240" width="1680" height="24" fill="#201A3E" />
  </>
);

/** a black-robed monastery monk — one-off, local to this episode only */
const Monk: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1 }> = ({ x, y, s = 1, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${face * s} ${s})`}>
    <ellipse cy="10" rx="76" ry="13" fill="#000" opacity="0.18" />
    <path d="M-66 -300 Q0 -318 66 -300 L80 0 Q0 16 -80 0 Z" fill="#2A2420" stroke="#000" strokeWidth="5" />
    <rect x="-96" y="-290" width="30" height="110" rx="14" fill="#2A2420" stroke="#000" strokeWidth="4" />
    <rect x="66" y="-290" width="30" height="110" rx="14" fill="#2A2420" stroke="#000" strokeWidth="4" />
    <circle cx="-81" cy="-172" r="17" fill="#C98E66" stroke="#000" strokeWidth="3" />
    <circle cx="81" cy="-172" r="17" fill="#C98E66" stroke="#000" strokeWidth="3" />
    <circle cy="-360" r="60" fill="#C98E66" stroke="#000" strokeWidth="5" />
    <path d="M-60 -400 Q0 -420 60 -400 Q54 -372 0 -366 Q-54 -372 -60 -400 Z" fill="#C98E66" />
    <circle cx="-16" cy="-362" r="5" fill="#000" />
    <circle cx="16" cy="-362" r="5" fill="#000" />
    <path d="M-16 -330 Q0 -322 16 -330" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
);

/** a desert raider, tattered brown robes — background only, one-off and distinct from Part 7's blue-veiled tribesmen */
const Refugee: React.FC<{ x: number; y: number; s?: number; face?: 1 | -1 }> = ({ x, y, s = 1, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${face * s} ${s})`}>
    <ellipse cy="8" rx="58" ry="12" fill="#000" opacity="0.2" />
    <path d="M-54 -270 Q0 -288 54 -270 L64 0 Q0 14 -64 0 Z" fill="#6B5339" stroke="#000" strokeWidth="5" />
    <path d="M-44 -340 Q0 -352 44 -340 L46 -306 Q0 -296 -46 -306 Z" fill="#4A3A26" />
    <circle cy="-328" r="52" fill="#3A2E20" />
    <circle cx="-13" cy="-330" r="4" fill="#E8DCC4" />
    <circle cx="13" cy="-330" r="4" fill="#E8DCC4" />
  </g>
);

/** an iron pan on a tripod — lead liquid turns to gold at the cue */
const GoldPan: React.FC<{ x: number; y: number; gold: number }> = ({ x, y, gold }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 0 L0 60 L40 0 M-40 0 L40 0 M0 60 L0 100" stroke="#2A1A12" strokeWidth="10" fill="none" />
    <ellipse cx="0" cy="-10" rx="50" ry="16" fill="#3A3A3A" stroke="#000" strokeWidth="4" />
    <ellipse cx="0" cy="-14" rx="40" ry="11" fill={gold > 0.5 ? "#FFC93C" : "#7A7A86"} />
    {gold > 0.5 && <ellipse cx="0" cy="-16" rx="26" ry="6" fill="#FFF1A8" opacity={0.8} />}
  </g>
);

/** a chest of gold coins and jewels */
const Chest: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-100 0 L-100 -60 L100 -60 L100 0 Z" fill="#6B4A2E" stroke="#2A1A12" strokeWidth="6" />
    <path d="M-100 -60 Q0 -110 100 -60 L100 -80 Q0 -126 -100 -80 Z" fill="#8A5A33" stroke="#2A1A12" strokeWidth="6" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={-70 + i * 28} cy={-66 - rnd(i) * 10} r="13" fill="#FFC93C" stroke="#C9951F" strokeWidth="2" />
    ))}
    <circle cx="-30" cy="-78" r="9" fill="#E2504F" />
    <circle cx="20" cy="-82" r="9" fill="#5EC8FF" />
    <circle r="130" cx="0" cy="-60" fill="url(#glowG)" opacity={0.3 + 0.15 * Math.sin(t * 3)} />
  </g>
);

/** 1 — the alchemist turns lead into gold at a desert monastery */
export const SceneMonasteryGold: React.FC<SP> = ({ t, lt, s0 }) => {
  const tGold = at("gold", 2) - s0;
  const gold = pop(lt, tGold - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.05)} cy={1300}>
      <MonasteryInterior glow={gold} />
      <g transform="translate(220 1470) scale(1.05)">
        <Monk face={1} />
      </g>
      <g transform="translate(560 1470) scale(1.05)">
        <Alchemist face={-1} falcon={false} />
      </g>
      <g transform="translate(780 1460) scale(1)">
        <Santiago face={-1} staff={false} />
      </g>
      <GoldPan x={420} y={1500} gold={gold} />
    </Frame>
  );
};

/** 2 — they divide the gold and part ways */
export const SceneFarewell: React.FC<SP> = ({ t, lt }) => {
  const sep = lerp(lt, 0, 6, 0, 1);
  return (
    <Frame zoom={lerp(lt, 0, 6.3, 1.0, 1.06)} cy={1300}>
      <DesertDay dusk />
      <g transform={`translate(${340 - sep * 120} 1470) scale(1.05)`}>
        <Alchemist face={-1} />
      </g>
      <g transform={`translate(${700 + sep * 90} 1460) scale(1.05)`}>
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(980 760) scale(0.5)" opacity={0.7}>
        <Pyramids />
      </g>
    </Frame>
  );
};

/** 3 — under a full moon, he finally sees the pyramids and digs */
export const SceneDig: React.FC<SP> = ({ t, lt, s0 }) => {
  const tDig = at("digs", 4) - s0;
  const dig = pop(lt, tDig - 0.2, 0.5);
  return (
    <Frame zoom={lerp(lt, 0, 6, 1.0, 1.08)} cy={1300}>
      <NightDesert t={t} />
      <g transform="translate(760 820) scale(0.85)">
        <Pyramids />
      </g>
      <g transform={`translate(360 1480) rotate(${dig > 0 ? -18 : 0}) scale(1.05)`}>
        <Santiago face={1} staff={false} />
      </g>
      <ellipse cx="420" cy="1540" rx="70" ry="18" fill="#C9A26B" opacity={dig} />
      {dig > 0 && (
        <SparkleField t={t} n={10} x={370} y={1440} w={140} h={80} seed={33} size={10} o={dig * 0.6} color="#C9A26B" />
      )}
    </Frame>
  );
};

/** 4 — refugees catch and beat him, then the leader's dream-clue */
export const SceneAttacked: React.FC<SP> = ({ t, lt, s0 }) => {
  const tBeat = at("beat", 5) - s0;
  const close = pop(lt, tBeat - 0.3, 0.7);
  const shake = lt > tBeat && lt < tBeat + 0.5;
  return (
    <Frame zoom={lerp(lt, 0, 7.2, 1.0, 1.1)} cy={1300}>
      <NightDesert t={t} />
      <g transform={`translate(${540 + (shake ? Math.sin(t * 40) * 6 : 0)} 1470) scale(0.95)`}>
        <Santiago face={1} staff={false} />
      </g>
      {[-1.6, -0.55, 0.55].map((angle, i) => {
        const dist = lerp(close, 0, 1, 560, 340);
        const x = 540 + Math.sin(angle) * dist;
        const y = 1470 + Math.cos(angle) * 20;
        return <Refugee key={i} x={x} y={y} s={0.85} face={Math.sin(angle) > 0 ? -1 : 1} />;
      })}
    </Frame>
  );
};

/** 5 — home at the ruined church, the sycamore, and the treasure */
export const SceneTreasure: React.FC<SP> = ({ t, lt, s0 }) => {
  const tFind = at("finds", 6) - s0;
  const found = pop(lt, tFind - 0.3, 0.7);
  const windT = lerp(lt, tFind + 0.3, tFind + 1.6, 0, 1);
  return (
    <Frame zoom={lerp(lt, 0, 8.3, 1.0, 1.05)} cy={1300}>
      <Church t={t} />
      <g transform="translate(480 1470) scale(1.05)">
        <Santiago face={1} staff={false} />
      </g>
      {found > 0 && <Chest x={620} y={1500} s={found} t={t} />}
      {windT > 0 && (
        <>
          {Array.from({ length: 10 }).map((_, i) => {
            const ph = rnd(i + 20);
            const y = 1100 + ph * 300;
            const sweep = ((t * (220 + ph * 160) + i * 110) % 1400) - 200;
            return (
              <path
                key={i}
                d={`M${sweep} ${y} Q${sweep + 70} ${y - 16} ${sweep + 140} ${y}`}
                stroke="#FFFFFF" strokeWidth={3 + ph * 4} fill="none" opacity={windT * (0.25 + 0.25 * ph)} strokeLinecap="round"
              />
            );
          })}
        </>
      )}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  monastery_gold: SceneMonasteryGold,
  farewell: SceneFarewell,
  pyramids_dig: SceneDig,
  attacked: SceneAttacked,
  treasure: SceneTreasure,
};
