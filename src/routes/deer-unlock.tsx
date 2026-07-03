import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import mapBg from "@/assets/map.jpg";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";

export const Route = createFileRoute("/deer-unlock")({
  head: () => ({ meta: [{ title: "Forest Sanctuary Unlocked" }] }),
  component: Unlock,
});

function Unlock() {
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const a = setTimeout(() => setStage(1), 600);
    const b = setTimeout(() => setStage(2), 1700);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={mapBg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/60 to-emerald-700/70" />
      {[...Array(20)].map((_, i) => (
        <span key={i} className="pointer-events-none absolute text-xl" style={{
          left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%`,
          animation: `twinkle 2s ease-in-out ${i * 0.1}s infinite`,
        }}>🌿</span>
      ))}
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-amber-200">
            New Guardian Appears...
          </p>
          <div
            className={`mt-3 text-[10rem] leading-none drop-shadow-[0_0_40px_rgba(255,200,80,0.7)] transition-all duration-1000 ${
              stage >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          >🦌</div>
          <h1 className="mt-2 text-3xl font-black text-white" style={{ fontFamily: "Georgia, serif", textShadow: "0 4px 0 #064e3b" }}>
            Forest Sanctuary Unlocked!
          </h1>
          {stage >= 2 && (
            <WoodPanel className="mt-5 w-full text-center">
              <p className="text-base font-bold text-amber-950">
                "Greetings. I'm <span className="text-emerald-700">Deer</span>. The forest needs your help to grow strong again."
              </p>
              <div className="mt-4">
                <BigButton onClick={() => navigate({ to: "/map" })}>Return to Map 🗺️</BigButton>
              </div>
            </WoodPanel>
          )}
        </div>
      </div>
      <style>{`@keyframes twinkle { 0%,100%{opacity:0;transform:scale(0.5)} 50%{opacity:1;transform:scale(1.2)} }`}</style>
    </div>
  );
}
