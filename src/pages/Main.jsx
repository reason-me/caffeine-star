import { useState } from "react";
import { motion } from "framer-motion";
import ConstellationCanvas from "../components/ConstellationCanvas";
import CaffeineStatus from "../components/CaffeineStatus";
import DrinkSelector from "../components/DrinkSelector";
import DrinkLog from "../components/DrinkLog";
import StarBackground from "../components/StarBackground";
import { useCaffeine } from "../hooks/useCaffeine";

export default function Main({ constellation, onChangeConstellation }) {
  const { caffeine, logs, justAdded, addDrink } = useCaffeine();
  const [showSelector, setShowSelector] = useState(false);

  function handleSelect(drink) {
    addDrink(drink);
    setShowSelector(false);
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarBackground />

      <div className="relative z-10 min-h-screen w-full flex justify-center">
      <div
        className="w-full flex flex-col"
        style={{ maxWidth: 420, padding: "32px 24px 40px" }}
      >
        {/* Top bar */}
        <div className="w-full flex items-center justify-between mb-10">
          <div>
            <p
              className="mb-1"
              style={{
                fontFamily: "'MidnightConstellations', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: "#7fafc4",
                letterSpacing: "0.3em",
                textShadow: "none",
                paddingBottom: "8px"
              }}
            >
              ✦ Caffeine Star
            </p>
            <h1 className="font-bold text-lg" style={{ color: "#f0f6ff", lineHeight: 1.3 }}>
              {constellation.name}
            </h1>
          </div>
          <button
            onClick={onChangeConstellation}
            className="text-xs px-3 py-1.5 rounded-xl transition-all"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              color: "#64748b",
              padding: "6px"
            }}
          >
            별자리 변경
          </button>
        </div>

        {/* Status */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <CaffeineStatus caffeine={caffeine} />
        </motion.div>

        {/* Constellation */}
        <motion.div
          className="w-full my-6"
          animate={justAdded ? { scale: [1, 1.03, 1] } : {}}
          transition={{ duration: 0.5 }}
        >
          <ConstellationCanvas
            constellation={constellation}
            caffeine={caffeine}
            justAdded={justAdded}
          />
        </motion.div>

        {/* Add button */}
        <motion.button
          onClick={() => setShowSelector(true)}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl font-semibold text-sm mb-6 transition-all"
          style={{
            background: "rgba(56,189,248,0.1)",
            border: "1px solid rgba(56,189,248,0.25)",
            color: "#38bdf8",
            boxShadow: "0 0 20px rgba(56,189,248,0.05)",
            marginBottom: "15px"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(56,189,248,0.17)";
            e.currentTarget.style.boxShadow = "0 0 30px rgba(56,189,248,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(56,189,248,0.1)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(56,189,248,0.05)";
          }}
        >
          + 음료 추가
        </motion.button>

        {/* Log */}
        <div
          className="w-full rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
            paddingbottom:"5px"
          }}
        >
          <DrinkLog logs={logs} />
        </div>
      </div>
      </div>

      {showSelector && (
        <DrinkSelector onSelect={handleSelect} onClose={() => setShowSelector(false)} />
      )}
    </div>
  );
}
