import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/mouse/complete")({
  head: () => ({ meta: [{ title: "Waste Warrior!" }] }),
  component: Complete,
});

function Complete() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const done = state.completedModules.includes("mouse");
  const lastPledge = state.pledges[state.pledges.length - 1];
  const goNext = () =>
    navigate({ to: done && state.unlockedModules.includes("deer") ? "/deer-unlock" : "/map" });

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-200 to-amber-600">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <div className="text-[7rem] leading-none drop-shadow-2xl">🐭</div>
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {done ? "Module Complete" : "Try again to unlock"}
            </p>
            <h1 className="mt-1 text-2xl font-black text-amber-800" style={{ fontFamily: "Georgia, serif" }}>
              {done ? "Basti lanes look clean!" : "Almost there"}
            </h1>
            <p className="mt-2 text-sm font-bold text-amber-900">
              Wet and dry waste sorted. Plastic is reducing. Drains flow again.
            </p>
            {lastPledge && (
              <div className="mt-3 rounded-xl border-2 border-amber-700 bg-amber-50 p-2 text-sm font-bold text-amber-900">
                🤝 My promise: <span className="italic">{lastPledge}</span>
              </div>
            )}
            <div className="mt-3 text-2xl">♻️ Waste Warrior Badge</div>
            <div className="mt-4">
              <BigButton onClick={goNext}>
                {done && state.unlockedModules.includes("deer") ? "New Area Unlocked! 🦌" : "Back to Map 🗺️"}
              </BigButton>
            </div>
          </WoodPanel>
        </div>
      </div>
    </div>
  );
}
