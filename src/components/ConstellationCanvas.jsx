import { motion } from "framer-motion";

function normalizeLevel(caffeine) {
  return Math.min(caffeine / 400, 1);
}

function getCaffeineStage(caffeine) {
  if (caffeine < 100) return "dim";
  if (caffeine < 250) return "normal";
  if (caffeine < 400) return "bright";
  return "overdose";
}

const stageConfig = {
  dim:      { star: "#7ba8cc", glow: "#4a7fa8", line: "#5a8faa", glowBlur: 6 },
  normal:   { star: "#c8e0ff", glow: "#60aaff", line: "#80c0ff", glowBlur: 12 },
  bright:   { star: "#ffffff", glow: "#88ccff", line: "#aaddff", glowBlur: 20 },
  overdose: { star: "#ffcccc", glow: "#ff5555", line: "#ff8888", glowBlur: 24 },
};

const SIZE_MULTIPLIERS = [1.0, 1.5, 0.7, 1.3, 0.8, 1.6, 0.65, 1.2, 0.9, 1.4, 0.75, 1.1];

// 8각 sparkle 별 path 생성 (4방향 긴 끝 + 4방향 짧은 안쪽 점)
function sparklePath(cx, cy, outerR) {
  // 4개의 긴 끝(N/S/E/W) + 4개의 짧은 끝(45° 방향) + 각 사이 아주 작은 inner 점
  const longR = outerR;
  const shortR = outerR * 0.55;
  const innerR = outerR * 0.12;
  let d = "";
  for (let i = 0; i < 8; i++) {
    const outerAngle = (i * Math.PI) / 4 - Math.PI / 2;
    const innerAngle = outerAngle + Math.PI / 8;
    const r = i % 2 === 0 ? longR : shortR;
    const ox = cx + r * Math.cos(outerAngle);
    const oy = cy + r * Math.sin(outerAngle);
    const ix = cx + innerR * Math.cos(innerAngle);
    const iy = cy + innerR * Math.sin(innerAngle);
    d += (i === 0 ? "M" : "L") + ox.toFixed(3) + "," + oy.toFixed(3);
    d += "L" + ix.toFixed(3) + "," + iy.toFixed(3);
  }
  return d + "Z";
}

function getViewBox(stars, padding = 22) {
  const xs = stars.map(([x]) => x);
  const ys = stars.map(([, y]) => y);
  const minX = Math.min(...xs) - padding;
  const minY = Math.min(...ys) - padding;
  const maxX = Math.max(...xs) + padding;
  const maxY = Math.max(...ys) + padding;
  return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
}

export default function ConstellationCanvas({ constellation, caffeine, justAdded }) {
  const level = normalizeLevel(caffeine);
  const stage = getCaffeineStage(caffeine);
  const cfg = stageConfig[stage];

  const lineOpacity = 0.15 + level * 0.55;
  const starOpacity = 0.3 + level * 0.7;
  const baseGlowR = 1.8 + level * 5;
  const baseStarR = 1.8 + level * 2.2;
  const dropShadow = `drop-shadow(0 0 ${cfg.glowBlur + level * 14}px ${cfg.glow})`;
  const viewBox = getViewBox(constellation.stars);

  return (
    <div className="animate-float w-full flex items-center justify-center" style={{ height: 260 }}>
      <svg
        viewBox={viewBox}
        style={{ filter: dropShadow, overflow: "visible", width: "100%", height: "100%", maxWidth: 280 }}
      >
        {/* Lines — glow layer (흐릿하고 두껍게) */}
        {constellation.lines.map(([a, b], i) => {
          const [x1, y1] = constellation.stars[a];
          const [x2, y2] = constellation.stars[b];
          return (
            <motion.line
              key={`glow-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={cfg.glow}
              strokeWidth={3.5}
              strokeLinecap="round"
              animate={{ opacity: justAdded ? lineOpacity * 1.6 : lineOpacity * 0.75 }}
              transition={{ duration: justAdded ? 0.2 : 1.8 }}
              style={{ filter: "blur(3px)" }}
            />
          );
        })}

        {/* Lines — core layer (선명하고 얇게) */}
        {constellation.lines.map(([a, b], i) => {
          const [x1, y1] = constellation.stars[a];
          const [x2, y2] = constellation.stars[b];
          return (
            <motion.line
              key={`core-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={cfg.line}
              strokeWidth={0.6}
              strokeLinecap="round"
              animate={{ opacity: lineOpacity * 1.2 }}
              transition={{ duration: 1.8 }}
            />
          );
        })}

        {/* Stars */}
        {constellation.stars.map(([cx, cy], i) => {
          const sizeMul = SIZE_MULTIPLIERS[i % SIZE_MULTIPLIERS.length];
          const glowR = baseGlowR * sizeMul;
          const starR = baseStarR * sizeMul;

          return (
            <g key={i}>
              {/* Outer glow — blurred circle */}
              <motion.circle
                cx={cx} cy={cy}
                animate={{
                  r: justAdded ? glowR * 1.2 : glowR,
                  opacity: justAdded ? 0.4 : starOpacity * 0.28,
                }}
                transition={{ duration: justAdded ? 0.2 : 1.5 }}
                fill={cfg.glow}
                style={{ filter: "blur(2px)" }}
              />
              {/* Star sparkle — inner glow */}
              <motion.path
                d={sparklePath(cx, cy, starR * 2.2)}
                animate={{ opacity: justAdded ? 0.22 : starOpacity * 0.45 }}
                transition={{ duration: 1.2 }}
                fill={cfg.glow}
                style={{ filter: "blur(0.6px)" }}
              />
              {/* Star sparkle — core */}
              <motion.path
                d={sparklePath(cx, cy, starR)}
                animate={{ opacity: justAdded ? 0.85 : starOpacity }}
                transition={{ duration: 0.8 }}
                fill={cfg.star}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
