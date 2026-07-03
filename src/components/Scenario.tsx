import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";
import type { Choice, ModuleConfig } from "@/lib/scenarios";

type Phase = "intro" | "scenario" | "consequence" | "reflection";

export function ScenarioPlayer({
  config,
  onFinish,
}: {
  config: ModuleConfig;
  onFinish?: (result: { correctCount: number; total: number; pledge: string | null }) => void;
}) {
  const navigate = useNavigate();
  const { adjustHealth, addReward, addPledge, completeModule } = useGameState();
  const [phase, setPhase] = useState<Phase>("intro");
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Choice | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [pledge, setPledge] = useState<string | null>(null);

  const total = config.scenarios.length;
  const scenario = config.scenarios[idx];

  const choose = (c: Choice) => {
    setPicked(c);
    adjustHealth(c.healthDelta);
    addReward(c.xpDelta, c.coinsDelta);
    if (c.correct) setCorrectCount((n) => n + 1);
    setPhase("consequence");
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 < total) {
      setIdx(idx + 1);
      setPhase("scenario");
    } else {
      setPhase("reflection");
    }
  };

  const finish = () => {
    if (pledge) addPledge(pledge);
    if (onFinish) {
      onFinish({ correctCount, total, pledge });
      return;
    }
    // small bonus if most scenarios correct
    if (correctCount >= Math.ceil(total * 0.6)) {
      addReward(30, 15);
      adjustHealth(5);
      completeModule(config.id, config.nextUnlock, config.badge);
    }
    navigate({ to: config.completePath });
  };

  return (
    <GameFrame>
      <HUD showBack />
      <div className="flex flex-1 flex-col px-5 py-4">
        {phase === "intro" && (
          <div className="flex flex-1 flex-col items-center justify-center">
            <div
              className="text-[7rem] leading-none drop-shadow-xl"
              style={{ animation: "bob 2s ease-in-out infinite" }}
            >
              {config.mentorEmoji}
            </div>
            <WoodPanel className="mt-3 w-full text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
                {config.mentorName} · {config.title}
              </p>
              <p className="mt-2 text-base font-bold text-amber-950">
                "{config.mentorIntro}"
              </p>
              <p className="mt-3 text-xs font-semibold text-amber-800">
                {total} real-life decisions ahead. Choose wisely — Eco-Basti is watching.
              </p>
              <div className="mt-4">
                <BigButton onClick={() => setPhase("scenario")}>Start ▶</BigButton>
              </div>
            </WoodPanel>
            <style>{`@keyframes bob {0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
          </div>
        )}

        {phase === "scenario" && scenario && (
          <>
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-amber-900">
              <span>
                Decision {idx + 1} / {total}
              </span>
              <span>✅ {correctCount}</span>
            </div>
            <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-emerald-900/20">
              <div
                className={`h-full bg-gradient-to-r ${config.themeClass} transition-all`}
                style={{ width: `${(idx / total) * 100}%` }}
              />
            </div>

            <div
              className={`mb-4 rounded-3xl border-[3px] border-amber-900/60 bg-gradient-to-b ${config.themeClass} p-5 text-center shadow-xl`}
            >
              {scenario.scene && (
                <div className="text-6xl drop-shadow">{scenario.scene}</div>
              )}
              <p className="mt-2 text-base font-extrabold text-amber-950">
                {scenario.situation}
              </p>
            </div>

            <p className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-amber-800">
              What should they do?
            </p>

            <div className="flex flex-col gap-2">
              {scenario.choices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => choose(c)}
                  className="rounded-2xl border-[3px] border-amber-800 bg-amber-50 px-4 py-3 text-left text-sm font-extrabold text-amber-950 shadow-[0_4px_0_#92400e] transition active:translate-y-1 active:shadow-none"
                >
                  {c.emoji && <span className="mr-2 text-xl">{c.emoji}</span>}
                  {c.label}
                </button>
              ))}
            </div>
          </>
        )}

        {phase === "consequence" && picked && (
          <div className="flex flex-1 flex-col justify-center">
            <div
              className={`rounded-3xl border-[3px] p-5 text-center shadow-xl ${
                picked.correct
                  ? "border-emerald-700 bg-emerald-100"
                  : "border-rose-700 bg-rose-100"
              }`}
            >
              <div className="text-5xl">{picked.correct ? "🌟" : "⚠️"}</div>
              <h3
                className={`mt-1 text-xl font-black ${
                  picked.correct ? "text-emerald-800" : "text-rose-800"
                }`}
              >
                {picked.correct ? "Good decision!" : "Think again…"}
              </h3>
              <p className="mt-3 text-sm font-bold text-amber-950">
                <span className="block text-xs font-bold uppercase tracking-widest text-amber-700">
                  What happens
                </span>
                {picked.consequence}
              </p>

              <div
                className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-extrabold ${
                  picked.healthDelta >= 0
                    ? "bg-emerald-200 text-emerald-900"
                    : "bg-rose-200 text-rose-900"
                }`}
              >
                Eco-Basti Health {picked.healthDelta >= 0 ? "+" : ""}
                {picked.healthDelta}
              </div>
              {picked.xpDelta > 0 && (
                <div className="mt-1 text-xs font-bold text-amber-800">
                  ⭐ +{picked.xpDelta} XP · 🪙 +{picked.coinsDelta}
                </div>
              )}

              <div className="mt-4 rounded-2xl border-2 border-amber-800/40 bg-amber-50 p-3 text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                  Why it matters
                </p>
                <p className="mt-1 text-sm font-semibold text-amber-950">
                  {picked.explanation}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <BigButton onClick={next}>
                {idx + 1 < total ? "Next Decision ➡" : "Reflect 💭"}
              </BigButton>
            </div>
          </div>
        )}

        {phase === "reflection" && (
          <div className="flex flex-1 flex-col justify-center">
            <WoodPanel className="text-center">
              <div className="text-5xl">💭</div>
              <h3 className="mt-1 text-2xl font-black text-emerald-800">
                Time to reflect
              </h3>
              <p className="mt-2 text-sm font-bold text-amber-950">
                {config.reflectionQuestion}
              </p>
              <div className="mt-4 flex flex-col gap-2 text-left">
                {config.pledgeOptions.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPledge(p)}
                    className={`rounded-2xl border-2 px-3 py-2 text-sm font-bold transition ${
                      pledge === p
                        ? "border-emerald-700 bg-emerald-100 text-emerald-900 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                        : "border-amber-700 bg-amber-50 text-amber-950"
                    }`}
                  >
                    {pledge === p ? "✅ " : "○ "} {p}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <BigButton onClick={finish} disabled={!pledge}>
                  {pledge ? "I promise! 🤝" : "Pick one to continue"}
                </BigButton>
              </div>
            </WoodPanel>
          </div>
        )}
      </div>
    </GameFrame>
  );
}
