import { createFileRoute, useNavigate } from "@tanstack/react-router";
import crow from "@/assets/crow.png";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/crow/complete")({
  head: () => ({ meta: [{ title: "Water Guardian!" }] }),
  component: Complete,
});

function Complete() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const done = state.completedModules.includes("crow");
  const lastPledge = state.pledges[state.pledges.length - 1];
  const goNext = () =>
    navigate({ to: done && state.unlockedModules.includes("mouse") ? "/mouse-unlock" : "/map" });

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-300 to-sky-700">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <img src={crow} alt="" className="h-40 w-40 drop-shadow-2xl" />
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {done ? "Module Complete" : "Try again to unlock"}
            </p>
            <h1 className="mt-1 text-2xl font-black text-sky-800" style={{ fontFamily: "Georgia, serif" }}>
              {done ? "Basti taps run longer!" : "Almost there"}
            </h1>
            <p className="mt-2 text-sm font-bold text-amber-900">
              Less waste, fuller tanks. The community pond is recovering.
            </p>
            {lastPledge && (
              <div className="mt-3 rounded-xl border-2 border-sky-700 bg-sky-50 p-2 text-sm font-bold text-sky-900">
                🤝 My promise: <span className="italic">{lastPledge}</span>
              </div>
            )}
            <div className="mt-3 text-2xl">💧 Water Guardian Badge</div>
            <div className="mt-4">
              <BigButton onClick={goNext}>
                {done && state.unlockedModules.includes("mouse") ? "New Area Unlocked! 🐭" : "Back to Map 🗺️"}
              </BigButton>
            </div>
          </WoodPanel>
        </div>
      </div>
    </div>
  );
}
