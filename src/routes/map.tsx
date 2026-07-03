import { createFileRoute, useNavigate } from "@tanstack/react-router";
import mapBg from "@/assets/map.jpg";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [{ title: "Eco-Basti Map" }] }),
  component: MapScreen,
});

type Area = {
  id: string;
  emoji: string;
  name: string;
  top: string;
  left: string;
  route?: string;
};

const AREAS: Area[] = [
  { id: "tortoise", emoji: "🐢", name: "Healthy Habits", top: "26%", left: "22%", route: "/tortoise" },
  { id: "crow", emoji: "🐦‍⬛", name: "Crow Pond", top: "44%", left: "70%", route: "/crow" },
  { id: "mouse", emoji: "🐭", name: "Mouse Workshop", top: "60%", left: "30%", route: "/mouse" },
  { id: "deer", emoji: "🦌", name: "Forest Sanctuary", top: "76%", left: "65%", route: "/deer" },
  { id: "dove", emoji: "🕊️", name: "Community Guardians", top: "12%", left: "70%", route: "/dove" },
];

function MapScreen() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const prereqDone = ["tortoise", "crow", "mouse", "deer"].every((m) =>
    state.completedModules.includes(m)
  );
  const doveUnlocked = prereqDone || state.unlockedModules.includes("dove");

  return (
    <div className="relative min-h-screen overflow-hidden bg-emerald-200">
      <HUD />
      <div className="relative">
        <img src={mapBg} alt="Eco-Basti world map" className="block w-full" width={768} height={1280} />
        {AREAS.map((a) => {
          const completed = state.completedModules.includes(a.id);
          const unlocked = a.id === "dove" ? doveUnlocked : state.unlockedModules.includes(a.id);
          return (
            <button
              key={a.id}
              onClick={() => unlocked && a.route && navigate({ to: a.route })}
              disabled={!unlocked || !a.route}
              style={{ top: a.top, left: a.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition ${
                unlocked ? "" : "grayscale opacity-70"
              }`}
            >
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 text-3xl shadow-xl ${
                  completed
                    ? "border-amber-400 bg-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.8)]"
                    : unlocked
                    ? "border-emerald-600 bg-white animate-pulse-slow"
                    : "border-slate-500 bg-slate-300"
                }`}
              >
                <span>{a.emoji}</span>
                {!unlocked && <span className="absolute -bottom-1 -right-1 text-base">🔒</span>}
                {completed && <span className="absolute -bottom-1 -right-1 text-base">✅</span>}
              </div>
              <span className="mt-1 rounded-md bg-amber-900/85 px-1.5 py-0.5 text-[10px] font-bold text-amber-50 shadow">
                {a.name}
              </span>
            </button>
          );
        })}
      </div>
      <div className="space-y-2 px-5 py-4">
        <div className="rounded-2xl border-2 border-emerald-800/40 bg-white/85 p-3 text-center text-sm font-bold text-emerald-900 backdrop-blur">
          {state.health >= 75
            ? "🌿 Eco-Basti is thriving — clean lanes, happy animals, healthy children!"
            : state.health >= 50
            ? "🌤️ Eco-Basti is improving. Keep making good decisions!"
            : state.health >= 25
            ? "⚠️ Eco-Basti needs help — dirty lanes, sick animals, low water."
            : "🆘 Eco-Basti is in danger! Make wiser choices to bring it back to life."}
        </div>
        <div className="rounded-2xl border-2 border-emerald-800/40 bg-white/85 p-3 text-center text-xs font-bold text-emerald-900 backdrop-blur">
          {state.completedModules.length === 0
            ? "👉 Tap the Tortoise to face your first real-life decision."
            : state.completedModules.length < 4
            ? `${state.completedModules.length}/4 modules complete · ${state.pledges.length} pledges made`
            : state.completedModules.includes("dove")
            ? "🕊️ You are an Eco Hero!"
            : "🕊️ Final mission with Dove is unlocked!"}
        </div>
      </div>
      <style>{`
        @keyframes pulse-slow {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.6); }
          50% { box-shadow: 0 0 0 12px rgba(16,185,129,0); }
        }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
