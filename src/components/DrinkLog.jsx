import { motion, AnimatePresence } from "framer-motion";

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
}

export default function DrinkLog({ logs }) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-2xl mb-2">☕</p>
        <p className="text-sm" style={{ color: "#334155" }}>아직 기록이 없어요</p>
      </div>
    );
  }

  const total = logs.reduce((sum, l) => sum + l.caffeine, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-4" style={{margin:"10px" }}>
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#334155"}}>
          오늘의 기록
        </p>
        <span className="text-xs font-mono" style={{ color: "#38bdf8" }}>
          총 {total}mg
        </span>
      </div>

      <div className="space-y-1.5">
        <AnimatePresence initial={false}>
          {[...logs].reverse().map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -12, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: 12, height: 0 }}
              className="flex items-center justify-between py-3 px-4 rounded-xl"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#38bdf8", boxShadow: "0 0 6px #38bdf8" }}
                />
                <span className="text-sm font-medium" style={{ color: "#cbd5e1" }}>
                  {log.drinkName}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs" style={{ color: "#334155" }}>
                  {formatTime(log.timestamp)}
                </span>
                <span
                  className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md"
                  style={{ color: "#38bdf8", background: "rgba(56,189,248,0.08)" }}
                >
                  +{log.caffeine}mg
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
