import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import crow from "@/assets/crow.png";
import mapBg from "@/assets/map.jpg";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";

export const Route = createFileRoute("/crow-unlock")({
  head: () => ({ meta: [{ title: "New Area Unlocked!" }] }),
  component: CrowUnlock,
});

function CrowUnlock() {
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const a = setTimeout(() => setStage(1), 600);
    const b = setTimeout(() => setStage(2), 1800);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={mapBg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" width={768} height={1280} />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/50 to-sky-900/60" />
      {/* Sparkles */}
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-xl"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
            animation: `twinkle 2s ease-in-out ${i * 0.1}s infinite`,
          }}
        >
          ✨
        </span>
      ))}
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <p
            className={`text-center text-sm font-bold uppercase tracking-widest text-amber-200 transition-all ${
              stage >= 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            New Guardian Appears...
          </p>
          <img
            src={crow}
            alt="Crow"
            className={`mt-3 h-52 w-52 drop-shadow-[0_0_40px_rgba(255,200,80,0.7)] transition-all duration-1000 ${
              stage >= 1 ? "scale-100 opacity-100 translate-y-0" : "scale-50 opacity-0 -translate-y-8"
            }`}
            width={768}
            height={768}
          />
          <h1
            className={`mt-4 text-center text-3xl font-black text-white transition-all duration-700 ${
              stage >= 1 ? "opacity-100" : "opacity-0"
            }`}
            style={{ fontFamily: "Georgia, serif", textShadow: "0 4px 0 #0c4a6e" }}
          >
            Crow Pond Unlocked!
          </h1>
          {stage >= 2 && (
            <WoodPanel className="mt-5 w-full text-center">
              <p className="text-base font-bold text-amber-950">
                "Hello, friend! I'm <span className="text-sky-700">Crow</span>. Water is one of our most precious resources.
                Every drop matters!"
              </p>
              <div className="mt-3 text-xs font-semibold text-amber-700 italic">
                Coming next: Water Saver Sorting & Water Cycle Puzzle
              </div>
              <div className="mt-4">
                <BigButton onClick={() => navigate({ to: "/map" })}>
                  Return to Map 🗺️
                </BigButton>
              </div>
            </WoodPanel>
          )}
        </div>
      </div>
      <style>{`@keyframes twinkle { 0%,100%{opacity:0;transform:scale(0.5)} 50%{opacity:1;transform:scale(1.2)} }`}</style>
    </div>
  );
}
