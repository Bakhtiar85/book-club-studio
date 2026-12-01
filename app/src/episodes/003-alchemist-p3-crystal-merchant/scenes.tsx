import React from "react";
import { Cloud, Sun, House, SparkleField, Glow, Sparkle, C, lerp, pop, rnd } from "../../engine/kit";
import { at, SceneProps } from "../../engine/cues";
import { Frame, SkyG } from "../../engine/scene";
import { Santiago, CrystalMerchant } from "../../books/the-alchemist/world";

type SP = SceneProps;

/** a crystal glass: simple faceted cup shape */
const Glass: React.FC<{ x: number; y: number; s?: number; tint?: string }> = ({ x, y, s = 1, tint = "#BFE4FF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 0 L-16 -48 L16 -48 L20 0 Q0 10 -20 0 Z" fill={tint} fillOpacity="0.8" stroke="#2A1A12" strokeWidth="3" />
    <rect x="-20" y="-2" width="40" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.6" />
  </g>
);

/** the shop's back wall: wooden shelf lined with crystal glassware */
const ShopShelf: React.FC<{ seed: number }> = ({ seed }) => (
  <g>
    <rect x="80" y="520" width="920" height="420" rx="10" fill="#6B4A2E" stroke="#2A1A12" strokeWidth="6" />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x="110" y={570 + r * 120} width="860" height="16" fill="#4A3220" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <Glass key={i} x={160 + i * 115} y={566 + r * 120} s={0.85 + rnd(seed + r * 7 + i) * 0.3} tint={["#BFE4FF", "#FFD9E8", "#FFF3C2"][(seed + i + r) % 3]} />
        ))}
      </g>
    ))}
  </g>
);

const ShopInterior: React.FC<{ t: number; dawn?: boolean }> = ({ t, dawn }) => (
  <>
    <SkyG id={dawn ? "mDawnWall" : "mWall"} a={dawn ? "#3A2E55" : "#8A5A3C"} b={dawn ? "#1A1F5C" : "#5E3A24"} />
    <rect x="-300" y="1240" width="1680" height="680" fill="#9A6640" />
    <rect x="-300" y="1240" width="1680" height="20" fill="#6B4128" />
    <ShopShelf seed={dawn ? 11 : 3} />
    {/* small window */}
    <rect x="420" y="220" width="240" height="220" rx="16" fill={dawn ? "#2E2A50" : "#BFE4FF"} stroke="#4A2E1A" strokeWidth="14" />
    <rect x="420" y="220" width="240" height="220" fill="none" stroke="#4A2E1A" strokeWidth="6" />
    <path d="M540 220 L540 440 M420 330 L660 330" stroke="#4A2E1A" strokeWidth="8" />
    {dawn && <circle cx="620" cy="280" r="26" fill="#FFF1C2" opacity={0.8 + 0.2 * Math.sin(t * 3)} />}
    {/* counter */}
    <rect x="200" y="1380" width="680" height="140" rx="14" fill="#8A5A3A" stroke="#2A1A12" strokeWidth="6" />
    <rect x="200" y="1380" width="680" height="24" fill="#A8744E" />
  </>
);

/** 1 — cleaning the dusty crystal, offered a job */
export const SceneClean: React.FC<SP> = ({ t, lt }) => (
  <Frame zoom={lerp(lt, 0, 6.5, 1.0, 1.08)} cy={1300}>
    <ShopInterior t={t} />
    <g transform="translate(720 1460) scale(1.05)">
      <CrystalMerchant t={t} face={-1} />
    </g>
    <g transform="translate(400 1470) scale(1.05)">
      <Santiago face={1} wave={Math.sin(lt * 3) * 0.15 + 0.2} staff={false} />
    </g>
  </Frame>
);

/** 2 — his idea: a display case outside draws customers in */
export const SceneDisplay: React.FC<SP> = ({ t, lt, s0 }) => {
  const tCust = at("customers", 3) - s0;
  const glint = pop(lt, tCust - 0.3, 0.6);
  return (
    <Frame zoom={lerp(lt, 0, 6.8, 1.0, 1.06)} cy={1300}>
      <SkyG id="dSky" a="#7FD0FF" b="#FFE0A8" />
      <Cloud x={160 + t * 6} y={260} s={0.8} />
      <House x={300} y={1250} w={360} h={440} tint="#F2D9A0" dome />
      <rect x="-300" y="1240" width="1680" height="680" fill="#E7C877" />
      <rect x="-300" y="1240" width="1680" height="24" fill="#D9B45E" />
      {/* the display case */}
      <g transform="translate(680 1500)">
        <rect x="-110" y="-180" width="220" height="180" rx="10" fill="#BFE4FF" fillOpacity="0.35" stroke="#2A1A12" strokeWidth="5" />
        {[0, 1, 2].map((i) => <Glass key={i} x={-60 + i * 60} y={-20} s={1.1} tint={["#BFE4FF", "#FFD9E8", "#FFF3C2"][i]} />)}
        {glint > 0 && <SparkleField t={t} n={5} x={-110} y={-180} w={220} h={180} seed={21} size={14} o={glint} color="#FFFFFF" />}
      </g>
      <g transform="translate(130 1500) scale(1.05)">
        <Santiago face={1} wave={0.3 + Math.sin(lt * 2) * 0.1} staff={false} />
      </g>
      <g transform="translate(300 1500) scale(1.05)">
        <CrystalMerchant t={t} face={1} pleased={glint} />
      </g>
      {/* two curious customers approaching */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${860 + i * 90 + lerp(lt, 2, 6.5, 40, 0)} 1510) scale(0.75)`} opacity={lerp(lt, 2, 3, 0, 1)}>
          <ellipse cy="6" rx="24" ry="8" fill="#000" opacity="0.15" />
          <rect x="-16" y="-80" width="32" height="80" rx="14" fill={i ? "#9DBA5E" : "#D9644A"} />
          <circle cy="-96" r="18" fill="#C98E66" />
        </g>
      ))}
    </Frame>
  );
};

/** 3 — tea in crystal glasses, the shop becomes the talk of the town */
export const SceneTea: React.FC<SP> = ({ t, lt, s0 }) => {
  const tTea = at("tea", 4) - s0;
  const steam = lt > tTea - 0.2;
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.07)} cy={1300}>
      <SkyG id="tSky" a="#FF8A6B" b="#FFD59A" />
      <circle cx="860" cy="980" r="140" fill="#FFE07A" />
      <House x={300} y={1250} w={360} h={440} tint="#F2D9A0" dome />
      <rect x="-300" y="1240" width="1680" height="680" fill="#E7C877" />
      <rect x="-300" y="1240" width="1680" height="24" fill="#D9B45E" />
      {/* little tea table with crystal glasses */}
      <g transform="translate(680 1500)">
        <rect x="-90" y="-20" width="180" height="24" rx="8" fill="#8A5A3A" stroke="#2A1A12" strokeWidth="5" />
        <rect x="-80" y="4" width="16" height="90" fill="#6B3A1E" />
        <rect x="64" y="4" width="16" height="90" fill="#6B3A1E" />
        {[-40, 10, 55].map((x, i) => (
          <g key={i} transform={`translate(${x} -30)`}>
            <Glass x={0} y={0} s={0.7} tint="#E8B23A" />
            {steam && [0, 1].map((k) => (
              <path key={k} d={`M${-6 + k * 12} -40 Q${-10 + k * 12} -60 ${-6 + k * 12} -80`} stroke="#FFFFFF" strokeWidth="4" fill="none" opacity={0.5 + 0.3 * Math.sin(t * 3 + i + k)} />
            ))}
          </g>
        ))}
      </g>
      {/* townsfolk who climbed the hill for tea */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${840 + i * 70} 1510) scale(0.8)`}>
          <ellipse cy="6" rx="24" ry="8" fill="#000" opacity="0.15" />
          <rect x="-16" y="-84" width="32" height="84" rx="14" fill={["#3F6FB5", "#9DBA5E", "#D9644A"][i]} />
          <circle cy="-100" r="18" fill="#C98E66" />
        </g>
      ))}
      <g transform="translate(130 1500) scale(1.05)">
        <Santiago face={1} wave={0.2 + Math.sin(lt * 1.6) * 0.1} staff={false} />
      </g>
      <g transform="translate(300 1500) scale(1.05)">
        <CrystalMerchant t={t} face={1} pleased={1} />
      </g>
    </Frame>
  );
};

/** 4 — enough money to go home, until he finds the two stones */
export const SceneMoney: React.FC<SP> = ({ t, lt, s0 }) => {
  const tStones = at("stones", 5) - s0;
  const glow = pop(lt, tStones - 0.2, 0.6);
  return (
    <Frame cy={1300}>
      <ShopInterior t={t} dawn />
      <SparkleField t={t} n={14} x={0} y={0} w={1080} h={300} seed={70} size={5} color="#FFFBE0" />
      <g transform="translate(540 1470) scale(1.1)">
        <Santiago face={1} staff={false} />
      </g>
      <g transform="translate(620 1360)">
        <Glow x={0} y={0} r={90} o={0.7} />
        <path d="M-30 10 Q-30 -26 0 -26 Q30 -26 30 10 Q30 30 0 30 Q-30 30 -30 10 Z" fill="#8A5A3A" stroke="#2A1A12" strokeWidth="4" />
        <circle cx="-7" cy="-4" r="8" fill="#FFC93C" stroke="#2A1A12" strokeWidth="2" />
        <circle cx="8" cy="2" r="8" fill="#FFC93C" stroke="#2A1A12" strokeWidth="2" />
      </g>
      {glow > 0 && (
        <g transform="translate(420 1360)">
          <Glow x={0} y={0} r={110} o={glow * 0.8} />
          <circle cx={-16} cy={0} r="15" fill="#2A1A12" stroke="#FFFDF3" strokeWidth="3" opacity={glow} />
          <circle cx={16} cy={5} r="15" fill="#FFFDF3" stroke="#2A1A12" strokeWidth="3" opacity={glow} />
        </g>
      )}
    </Frame>
  );
};

/** 5 — instead of going home, he sets off across the desert */
export const SceneDesert: React.FC<SP> = ({ t, lt, s0 }) => {
  const tDesert = at("desert", 6) - s0;
  const step = pop(lt, tDesert - 0.3, 0.7);
  return (
    <Frame zoom={lerp(lt, 0, 7, 1.0, 1.08)} cy={1300}>
      <SkyG id="deSky" a={C.skyTop} b="#FFE0A8" />
      <Sun x={820} y={420} t={t} />
      <Cloud x={200 - t * 4} y={320} s={0.7} o={0.6} />
      <path d="M-300 1200 Q200 1080 600 1180 Q900 1120 1400 1200 L1400 2300 L-300 2300 Z" fill={C.sand} />
      <path d="M-300 1420 Q300 1340 800 1440 Q1100 1380 1400 1440 L1400 2300 L-300 2300 Z" fill={C.sandDark} />
      {/* distant caravan silhouette */}
      <g opacity={0.5 + 0.2 * step}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${260 + i * 110} 1300) scale(0.5)`}>
            <path d="M-30 20 L-30 -40 Q0 -70 30 -40 L30 20 Z" fill="#6B4A2E" />
            <circle cx="0" cy="-55" r="14" fill="#6B4A2E" />
          </g>
        ))}
      </g>
      <g transform={`translate(${lerp(step, 0, 1, 460, 540)} 1480) scale(1.1)`}>
        <Santiago face={1} staff walk={step > 0 ? t * 0.8 : 0} />
      </g>
      {step > 0 && Array.from({ length: 5 }).map((_, i) => (
        <Sparkle key={i} x={540 + Math.cos(i * 1.4) * 140 * step} y={1350 - Math.sin(i * 1.1) * 100 * step} r={12 + 5 * Math.sin(t * 4 + i)} o={step * 0.8} color="#FFE9A8" />
      ))}
    </Frame>
  );
};

/** scene id (from script.json "scene") -> component */
export const SCENES: Record<string, React.FC<SP>> = {
  clean: SceneClean,
  display: SceneDisplay,
  tea: SceneTea,
  money: SceneMoney,
  desert: SceneDesert,
};
