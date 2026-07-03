import { createFileRoute, useNavigate } from "@tanstack/react-router";
import garden from "@/assets/healthy-garden.jpg";
import tortoise from "@/assets/tortoise.png";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/tortoise/complete")({
  head: () => ({ meta: [{ title: "Healthy Habits Hero!" }] }),
  component: Complete,
});

function Complete() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const done = state.completedModules.includes("tortoise");
  const lastPledge = state.pledges[state.pledges.length - 1];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={garden} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100/30 to-emerald-900/50" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <img
            src={tortoise}
            alt=""
            className="h-40 w-40 drop-shadow-2xl"
            style={{ animation: "cheer 1s ease-in-out infinite" }}
            width={768}
            height={768}
          />
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {done ? "Module Complete" : "Try again to unlock"}
            </p>
            <h1 className="mt-1 text-2xl font-black text-emerald-800" style={{ fontFamily: "Georgia, serif" }}>
              {done ? "Eco-Basti feels healthier!" : "Almost there"}
            </h1>
            <p className="mt-2 text-sm font-bold text-amber-900">
              Children in the basti are brushing right, washing hands, and drinking safe water.
            </p>
            {lastPledge && (
              <div className="mt-3 rounded-xl border-2 border-emerald-700 bg-emerald-50 p-2 text-sm font-bold text-emerald-900">
                🤝 My promise: <span className="italic">{lastPledge}</span>
              </div>
            )}
            <div className="mt-3 text-2xl">🥦 Healthy Habits Hero Badge</div>
            <div className="mt-4">
              <BigButton onClick={() => navigate({ to: "/map" })}>Back to Map 🗺️</BigButton>
            </div>
          </WoodPanel>
        </div>
      </div>
      <style>{`@keyframes cheer { 0%,100%{transform:translateY(0) rotate(-4deg)} 50%{transform:translateY(-10px) rotate(4deg)} }`}</style>
    </div>
  );
}
