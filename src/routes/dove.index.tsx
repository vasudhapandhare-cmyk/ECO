import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";
import { DOVE } from "@/lib/scenarios";

export const Route = createFileRoute("/dove/")({
  head: () => ({ meta: [{ title: "Dove — Community Guardians" }] }),
  component: DoveHub,
});

type Activity = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  route: string;
};

const ACTIVITIES: Activity[] = [
  {
    id: "choice",
    emoji: "🤔",
    title: "Community Choice Challenge",
    subtitle: "Real basti situations. Choose the right action.",
    route: "/dove/choice",
  },
  {
    id: "cleanup",
    emoji: "🧹",
    title: "Community Clean-Up Mission",
    subtitle: "Tap litter and sort it into the right bin in 90 seconds.",
    route: "/dove/cleanup",
  },
  {
    id: "help",
    emoji: "🤝",
    title: "Help Your Community",
    subtitle: "Villagers need help. Pick a task, improve Eco-Basti.",
    route: "/dove/help",
  },
];

function DoveHub() {
  const navigate = useNavigate();
  const { state } = useGameState();
  const done = state.doveActivities;
  const allDone = ACTIVITIES.every((a) => done.includes(a.id));

  return (
    <GameFrame>
      <HUD showBack />
      <div className="flex flex-1 flex-col px-5 py-4">
        <div className="text-center">
          <div
            className="text-[5rem] leading-none drop-shadow-xl"
            style={{ animation: "fly 3s ease-in-out infinite" }}
          >
            🕊️
          </div>
          <WoodPanel className="mt-2 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              {DOVE.mentorName} · {DOVE.title}
            </p>
            <p className="mt-1 text-sm font-bold text-amber-950">"{DOVE.mentorIntro}"</p>
            <p className="mt-2 text-xs font-semibold text-indigo-800">
              Complete all 3 activities to unlock the final teamwork mission.
            </p>
            <div className="mt-2 flex justify-center gap-1">
              {ACTIVITIES.map((a) => (
                <span
                  key={a.id}
                  className={`h-2 w-8 rounded-full ${
                    done.includes(a.id) ? "bg-emerald-500" : "bg-amber-900/20"
                  }`}
                />
              ))}
            </div>
          </WoodPanel>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {ACTIVITIES.map((a) => {
            const isDone = done.includes(a.id);
            return (
              <button
                key={a.id}
                onClick={() => navigate({ to: a.route })}
                className={`flex items-center gap-3 rounded-3xl border-[3px] p-4 text-left shadow-[0_4px_0_#92400e] transition active:translate-y-1 active:shadow-none ${
                  isDone
                    ? "border-emerald-700 bg-emerald-50"
                    : "border-amber-800 bg-amber-50"
                }`}
              >
                <div className="text-4xl">{a.emoji}</div>
                <div className="flex-1">
                  <p className="text-base font-black text-amber-950">
                    {a.title} {isDone && "✅"}
                  </p>
                  <p className="text-xs font-semibold text-amber-800">{a.subtitle}</p>
                </div>
                <span className="text-2xl text-amber-900">▶</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <BigButton
            disabled={!allDone}
            onClick={() => navigate({ to: "/dove/complete" })}
          >
            {allDone ? "Final Teamwork Mission 🕊️" : "Finish all 3 activities"}
          </BigButton>
        </div>
      </div>
      <style>{`@keyframes fly {0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(4deg)}}`}</style>
    </GameFrame>
  );
}
