import { useMemo } from "react";

export default function StarBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.6 + 0.4,
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, #0d1f3c 0%, #05080f 70%)",
        }}
      />
      {/* Nebula glow spots */}
      <div
        className="absolute rounded-full opacity-10"
        style={{
          width: 600, height: 600,
          top: -100, left: "20%",
          background: "radial-gradient(circle, #1e40af, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute rounded-full opacity-8"
        style={{
          width: 400, height: 400,
          top: "30%", right: "-5%",
          background: "radial-gradient(circle, #0e7490, transparent 70%)",
          filter: "blur(50px)",
        }}
      />
      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
