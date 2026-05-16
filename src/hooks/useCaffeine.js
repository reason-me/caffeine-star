import { useState, useEffect, useCallback } from "react";
import { loadState, saveState } from "../utils/storage";

// Caffeine half-life: 5 hours = 18000 seconds
const HALF_LIFE_MS = 5 * 60 * 60 * 1000;

function decayedCaffeine(caffeineMg, lastUpdated) {
  const elapsed = Date.now() - lastUpdated;
  return caffeineMg * Math.pow(0.5, elapsed / HALF_LIFE_MS);
}

function isSameDay(ts) {
  const d = new Date(ts);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
}

export function useCaffeine() {
  const [caffeine, setCaffeine] = useState(0);
  const [logs, setLogs] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [justAdded, setJustAdded] = useState(false);

  // Load from storage on mount
  useEffect(() => {
    const saved = loadState();
    if (!saved) return;

    const todayLogs = (saved.logs || []).filter((l) => isSameDay(l.timestamp));
    const decayed = decayedCaffeine(saved.caffeineMg || 0, saved.lastUpdated || Date.now());

    setLogs(todayLogs);
    setCaffeine(Math.max(0, decayed));
    setLastUpdated(saved.lastUpdated || Date.now());
  }, []);

  // Real-time decay: update every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCaffeine((prev) => {
        const now = Date.now();
        const decayed = prev * Math.pow(0.5, 60000 / HALF_LIFE_MS);
        setLastUpdated(now);
        return Math.max(0, decayed);
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Persist to storage whenever caffeine or logs change
  useEffect(() => {
    saveState({ caffeineMg: caffeine, logs, lastUpdated });
  }, [caffeine, logs, lastUpdated]);

  const addDrink = useCallback((drink) => {
    const now = Date.now();
    // Apply decay to current caffeine before adding new
    const decayed = decayedCaffeine(caffeine, lastUpdated);
    const next = decayed + drink.caffeine;

    setCaffeine(next);
    setLastUpdated(now);
    setLogs((prev) => [
      ...prev,
      { id: now, drinkName: drink.name, caffeine: drink.caffeine, timestamp: now },
    ]);

    // Trigger burst animation
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }, [caffeine, lastUpdated]);

  return { caffeine, logs, justAdded, addDrink };
}
