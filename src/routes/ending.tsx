import { createFileRoute, useNavigate } from "@tanstack/react-router";
import garden from "@/assets/healthy-garden.jpg";
import { BigButton, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/ending")({
  head: () => ({ meta: [{ title: "Healthy Community" }] }),
  component: Ending,
});

function Ending() {
  const navigate = useNavigate();
  const { state, update } = useGameState();
  const prereqDone = ["tortoise", "crow", "mouse", "deer"].every((m) =>
    state.completedModules.includes(m)
  );
  const doveDone = state.completedModules.includes("dove");
  const allDone = prereqDone && doveDone;

  const reset = () => {
    if (typeof window !== "undefined") window.localStorage.removeItem("eco-basti-state");
    update({});
    navigate({ to: "/" });
  };

  const lastPledge = state.pledges[state.pledges.length - 1];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={garden} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-200/30 to-emerald-900/60" />
      {allDone &&
        [...Array(24)].map((_, i) => (
          <span
            key={i}
            className="pointer-events-none absolute text-2xl"
            style={{
              left: `${(i * 37) % 100}%`,
              top: "-5%",
              animation: `fall ${2 + (i % 4)}s linear ${i * 0.15}s infinite`,
            }}
          >
            {["🎉", "✨", "🌸", "🕊️", "⭐", "🌈"][i % 6]}
          </span>
        ))}
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD />
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <div
            className="text-[7rem] leading-none drop-shadow-2xl"
            style={{ animation: "fly 3s ease-in-out infinite" }}
          >
            🕊️
          </div>
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {allDone ? "Final Ceremony" : "Final Mission Locked"}
            </p>
            <h1
              className="mt-1 text-3xl font-black text-emerald-800"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {allDone ? "ECO HERO!" : "Almost there…"}
            </h1>
            {allDone ? (
              <>
                <p className="mt-2 text-sm font-bold text-amber-900">
                  {state.name || "Hero"}, all five mentors stand with you. Eco-Basti is clean, safe and
                  full of life.
                </p>
                {lastPledge && (
                  <div className="mt-3 rounded-xl border-2 border-emerald-700 bg-emerald-50 p-2 text-sm font-bold text-emerald-900">
                    🤝 My promise: <span className="italic">{lastPledge}</span>
                  </div>
                )}
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold">
                  <span className="rounded-full bg-emerald-200 px-3 py-1">🥦 Healthy Habits</span>
                  <span className="rounded-full bg-sky-200 px-3 py-1">💧 Water Guardian</span>
                  <span className="rounded-full bg-amber-200 px-3 py-1">♻️ Waste Warrior</span>
                  <span className="rounded-full bg-lime-200 px-3 py-1">🦌 Nature Friend</span>
                  <span className="col-span-2 rounded-full bg-indigo-200 px-3 py-1">
                    🕊️ Community Champion
                  </span>
                </div>
                <div className="mt-3 text-xl">🏆 Eco Hero Trophy</div>
                <div className="mt-2 text-base font-extrabold text-emerald-900">
                  ⭐ {state.xp} XP · 🪙 {state.coins} · 💚 Basti {state.health}/100
                </div>
                {state.pledges.length > 0 && (
                  <div className="mt-3 rounded-xl border-2 border-amber-700 bg-amber-50 p-2 text-left">
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                      My pledges
                    </p>
                    <ul className="mt-1 list-disc pl-5 text-xs font-semibold text-amber-900">
                      {state.pledges.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-4 flex gap-2">
                  <BigButton variant="ghost" onClick={() => navigate({ to: "/map" })}>
                    Map 🗺️
                  </BigButton>
                  <BigButton onClick={reset}>Play Again 🔁</BigButton>
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-bold text-amber-900">
                  {prereqDone
                    ? "The four mentors are ready. Enter the Dove module for the final teamwork mission."
                    : "Finish Tortoise, Crow, Mouse and Deer first — then Dove brings the community together for the final mission."}
                </p>
                <div className="mt-4">
                  <BigButton
                    onClick={() => navigate({ to: prereqDone ? "/dove" : "/map" })}
                  >
                    {prereqDone ? "Enter Dove 🕊️" : "Back to Map 🗺️"}
                  </BigButton>
                </div>
              </>
            )}
          </WoodPanel>
        </div>
      </div>
      <style>{`
        @keyframes fall { to { transform: translateY(110vh) rotate(720deg); } }
        @keyframes fly { 0%,100%{transform:translateY(0) rotate(-4deg)} 50%{transform:translateY(-14px) rotate(4deg)} }
      `}</style>
    </div>
  );
}
