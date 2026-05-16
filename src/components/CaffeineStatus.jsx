import { motion, AnimatePresence } from "framer-motion";

const stages = [
  { max: 100,      label: "조용한 별빛",   desc: "카페인이 아직 낮아요",        color: "#7fb3d3" },
  { max: 250,      label: "빛나는 별",     desc: "딱 좋은 상태예요 ✦",          color: "#60aaff" },
  { max: 400,      label: "폭발하는 별",   desc: "카페인이 높아요. 쉬어가세요", color: "#fbbf24" },
  { max: Infinity, label: "초신성 경고",   desc: "권장량 초과! 물 한 잔 드세요", color: "#f87171" },
];

function getStage(caffeine) {
  return stages.find((s) => caffeine < s.max);
}

export default function CaffeineStatus({ caffeine }) {
  const stage = getStage(caffeine);
  const percent = Math.min((caffeine / 400) * 100, 100);

  const barColor =
    caffeine >= 400 ? "#f87171" :
    caffeine >= 250 ? "#fbbf24" :
    caffeine >= 100 ? "#60aaff" : "#7fb3d3";

  return (
    <div className="w-full text-center space-y-3">
      <AnimatePresence mode="wait">
        <motion.p
          key={stage.label}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: stage.color, paddingBottom:"10px"}}
        >
          {stage.label}
        </motion.p>
      </AnimatePresence>

      <div className="flex items-end justify-center gap-1">
        <motion.span
          className="font-bold tabular-nums leading-none"
          style={{ fontSize: 64, color: "#f0f6ff", letterSpacing: "-2px"}}
          animate={{ scale: [1.06, 1] }}
          transition={{ duration: 0.4 }}
          key={Math.round(caffeine)}
        >
          {Math.round(caffeine)}
        </motion.span>
        <span className="mb-3 text-lg font-medium" style={{ color: "#475569" }}>mg</span>
      </div>

      <p className="text-sm" style={{ color: "#475569", lineHeight: 1.8 , paddingtop:"5px", paddingBottom:"5px"}}>{stage.desc}</p>

      {/* Bar */}
      <div className="flex flex-col items-center gap-1.5">
        <div
          className="w-40 h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)", paddingtop:"5px", paddingBottom:"5px"}}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: barColor, boxShadow: `0 0 8px ${barColor}` }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </div>
        <span className="text-xs" style={{ color: "#334155" , paddingtop:"5px" }}>
          권장 최대 400mg
        </span>
      </div>
    </div>
  );
}
