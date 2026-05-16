import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { drinks } from "../data/drinks";

export default function DrinkSelector({ onSelect, onClose }) {
  const [customName, setCustomName] = useState("");
  const [customMg, setCustomMg] = useState("");

  function handleCustom(e) {
    e.preventDefault();
    const mg = parseInt(customMg);
    if (!customName.trim() || isNaN(mg) || mg <= 0) return;
    onSelect({ name: customName.trim(), caffeine: mg, emoji: "☕" });
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center"
        style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-md flex flex-col overflow-hidden rounded-t-3xl"
          style={{
            background: "rgba(10,15,30,0.95)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "none",
            maxHeight: "78vh",
          }}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 260 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-white font-semibold text-base" style={{padding:"15px"}}>음료 선택</h2>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors"
              style={{ 
                background: "rgba(255,255,255,0.07)",
                color: "#94a3b8",
                padding: "3px",
                margin:"5px"
               }}
            >
              ×
            </button>
          </div>

          {/* Drink list */}
          <div className="overflow-y-auto flex-1 px-3 pb-2">
            {drinks.map((drink) => (
              <motion.button
                key={drink.id}
                onClick={() => onSelect(drink)}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-between px-4 py-4 rounded-xl transition-colors text-left mb-1"
                style={{ background: "transparent" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{drink.emoji}</span>
                  <span className="text-sm font-medium" style={{ color: "#cbd5e1" }}>{drink.name}</span>
                </div>
                <span
                  className="text-sm font-semibold font-mono px-2.5 py-1 rounded-lg"
                  style={{
                    color: "#38bdf8",
                    background: "rgba(56,189,248,0.1)",
                    padding:"3px"
                   }}
                >
                  {drink.caffeine}mg
                </span>
              </motion.button>
            ))}
          </div>

          {/* Custom input */}
          <form
            onSubmit={handleCustom}
            className="px-5 py-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs mb-3 font-medium" style={{
              color: "#475569",
              padding:"5px"
              }}>직접 입력</p>
              
            <div className="flex gap-2">
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="음료 이름"
                className="flex-1 text-sm px-3 py-2.5 rounded-xl outline-none placeholder:text-slate-700"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#e2e8f0",
                  padding:"5px"
                }}
              />
              <input
                value={customMg}
                onChange={(e) => setCustomMg(e.target.value)}
                placeholder="mg"
                type="number"
                className="w-16 text-sm px-3 py-2.5 rounded-xl outline-none placeholder:text-slate-700 text-center"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#e2e8f0",
                  padding:"5px"
                }}
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{
                  background: "rgba(56,189,248,0.15)",
                  color: "#38bdf8",
                  border: "1px solid rgba(56,189,248,0.25)",
                  padding:"5px"}}
              >
                추가
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
