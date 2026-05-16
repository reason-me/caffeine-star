import { motion } from "framer-motion";
import { constellations } from "../data/constellations";
import StarBackground from "../components/StarBackground";

export default function Onboarding({ onSelect }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-16 overflow-hidden">
      <StarBackground />

      <div className="relative z-10 w-full px-5" style={{ maxWidth: 420 }}>
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.p
            className="mb-14"
            style={{
              fontFamily: "'MidnightConstellations', sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#7fafc4",
              letterSpacing: "0.35em",
              textShadow: "none",
              paddingBottom: "8px"
            }}
          >
            ✦ Caffeine Star
          </motion.p>
          <h1
            className="text-3xl font-bold mb-20"
            style={{ color: "#f0f6ff", letterSpacing: "-0.3px", lineHeight: 1.45, paddingBottom: "8px"}}
          >
            당신의 별자리를<br />선택하세요
          </h1>
          <p className="text-sm" style={{ color: "#64748b", lineHeight: 1.9,paddingBottom: "8px" }}>
            선택한 별자리가 오늘 당신의 카페인 상태를<br />빛으로 표현해줄 거예요
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-x-3 gap-y-4">
          {constellations.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => onSelect(c)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group flex flex-col items-center justify-center gap-1.5 py-5 px-3 rounded-2xl text-center transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(56,189,248,0.07)";
                e.currentTarget.style.border = "1px solid rgba(56,189,248,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
              }}
            >
              <span className="text-white text-sm font-semibold">{c.name}</span>
              <span className="text-xs" style={{ color: "#475569" }}>{c.period}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
