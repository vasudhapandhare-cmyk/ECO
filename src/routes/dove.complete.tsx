import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";
import { DOVE } from "@/lib/scenarios";

export const Route = createFileRoute("/dove/complete")({
  head: () => ({ meta: [{ title: "Final Teamwork Mission" }] }),
  component: DoveComplete,
});

type Step = {
  mentor: string;
  emoji: string;
  label: string;
  action: string;
};

const STEPS: Step[] = [
  { mentor: "Tortoise", emoji: "🐢", label: "Healthy Habits", action: "Wash hands with soap" },
  { mentor: "Crow", emoji: "🐦‍⬛", label: "Water", action: "Close the tap while brushing" },
  { mentor: "Mouse", emoji: "🐭", label: "Waste", action: "Sort wet & dry waste" },
  { mentor: "Deer", emoji: "🦌", label: "Nature", action: "Refill the birds' water bowl" },
  { mentor: "Dove", emoji: "🕊️", label: "Community", action: "Invite a neighbour to join" },
];

function DoveComplete() {
  const navigate = useNavigate();
  const { state, addReward, adjustHealth, addPledge, completeModule } = useGameState();
  const [phase, setPhase] = useState<"mission" | "reflect">("mission");
  const [ticked, setTicked] = useState<string[]>([]);
  const [pledge, setPledge] = useState<string | null>(null);
  const alreadyDone = state.completedModules.includes("dove");

  const toggle = (m: string) => {
    setTicked((t) => (t.includes(m) ? t.filter((x) => x !== m) : [...t, m]));
  };

  const completeMission = () => {
    if (!alreadyDone) {
      // Final rewards: Community Champion badge + Eco Guardian trophy
      completeModule("dove", undefined, DOVE.badge);
      addReward(500, 250);
      adjustHealth(30);
    }
    setPhase("reflect");
  };

  const finishReflection = () => {
    if (pledge) addPledge(pledge);
    navigate({ to: "/ending" });
  };

  if (phase === "reflect") {
    return (
      <GameFrame>
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-4">
          <div className="text-6xl" style={{ animation: "fly 3s ease-in-out infinite" }}>
            🕊️
          </div>
          <WoodPanel className="mt-2 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Reflection
            </p>
            <h1 className="mt-1 text-xl font-black text-indigo-800">
              What will YOU do today?
            </h1>
            <div className="mt-3 flex flex-col gap-2 text-left">
              {DOVE.pledgeOptions.map((p) => (
                <button
                  key={p}
                  onClick={() => setPledge(p)}
                  className={`rounded-2xl border-2 px-3 py-2 text-sm font-bold transition ${
                    pledge === p
                      ? "border-emerald-700 bg-emerald-100 text-emerald-900 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                      : "border-amber-700 bg-amber-50 text-amber-950"
                  }`}
                >
                  {pledge === p ? "✅ " : "○ "}
                  {p}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <BigButton onClick={finishReflection} disabled={!pledge}>
                {pledge ? "I promise! 🤝" : "Pick one to continue"}
              </BigButton>
            </div>
          </WoodPanel>
        </div>
        <style>{`@keyframes fly {0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(4deg)}}`}</style>
      </GameFrame>
    );
  }

  const allTicked = ticked.length === STEPS.length;

  return (
    <GameFrame>
      <HUD showBack />
      <div className="flex flex-1 flex-col px-5 py-4">
        <WoodPanel className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
            Final Teamwork Mission
          </p>
          <h1 className="mt-1 text-2xl font-black text-indigo-800">
            All Five Mentors, One Basti
          </h1>
          <p className="mt-1 text-sm font-bold text-amber-950">
            Do ONE action from each mentor today to fully restore Eco-Basti.
          </p>
        </WoodPanel>

        <div className="mt-3 flex flex-col gap-2">
          {STEPS.map((s) => {
            const on = ticked.includes(s.mentor);
            return (
              <button
                key={s.mentor}
                onClick={() => toggle(s.mentor)}
                className={`flex items-center gap-3 rounded-2xl border-[3px] p-3 text-left transition ${
                  on
                    ? "border-emerald-700 bg-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                    : "border-amber-800 bg-amber-50"
                }`}
              >
                <div className="text-3xl">{s.emoji}</div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                    {s.mentor} · {s.label}
                  </p>
                  <p className="text-sm font-black text-amber-950">{s.action}</p>
                </div>
                <div className="text-2xl">{on ? "✅" : "⭕"}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-2xl border-2 border-indigo-700 bg-indigo-50 p-2 text-center text-xs font-bold text-indigo-900">
          {allTicked
            ? "🎉 The whole basti glows — flowers bloom, birds return, sky brightens!"
            : `${ticked.length}/5 mentor actions committed`}
        </div>

        <div className="mt-3">
          <BigButton onClick={completeMission} disabled={!allTicked}>
            {allTicked ? "Restore Eco-Basti! 🌈" : "Commit to all five"}
          </BigButton>
        </div>
      </div>
    </GameFrame>
  );
}
