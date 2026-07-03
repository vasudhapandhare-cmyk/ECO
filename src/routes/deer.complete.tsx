import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/deer/complete")({
  head: () => ({ meta: [{ title: "Nature Friend!" }] }),
  component: Complete,
});

function Complete() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const done = state.completedModules.includes("deer");
  const lastPledge = state.pledges[state.pledges.length - 1];
  const goNext = () =>
    navigate({ to: done && state.unlockedModules.includes("dove") ? "/ending" : "/map" });

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-lime-200 to-emerald-600">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <div className="text-[7rem] leading-none drop-shadow-2xl">🦌</div>
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {done ? "Module Complete" : "Try again to unlock"}
            </p>
            <h1 className="mt-1 text-2xl font-black text-emerald-800" style={{ fontFamily: "Georgia, serif" }}>
              {done ? "Animals return to Eco-Basti!" : "Almost there"}
            </h1>
            <p className="mt-2 text-sm font-bold text-amber-900">
              Sparrows on the windowsill, no plastic in the cows' food. Nature feels safe.
            </p>
            {lastPledge && (
              <div className="mt-3 rounded-xl border-2 border-emerald-700 bg-emerald-50 p-2 text-sm font-bold text-emerald-900">
                🤝 My promise: <span className="italic">{lastPledge}</span>
              </div>
            )}
            <div className="mt-3 text-2xl">🦌 Nature Friend Badge</div>
            <div className="mt-4">
              <BigButton onClick={goNext}>
                {done && state.unlockedModules.includes("dove") ? "Final Mission — Dove 🕊️" : "Back to Map 🗺️"}
              </BigButton>
            </div>
          </WoodPanel>
        </div>
      </div>
    </div>
  );
}
