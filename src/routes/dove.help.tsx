import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/dove/help")({
  head: () => ({ meta: [{ title: "Help Your Community" }] }),
  component: HelpCommunity,
});

type Task = {
  id: string;
  emoji: string;
  villager: string;
  request: string;
  effect: string;
  explanation: string;
  healthDelta: number;
  xpDelta: number;
  coinsDelta: number;
};

const TASKS: Task[] = [
  {
    id: "water",
    emoji: "🫗",
    villager: "Uncle Ram",
    request: "Help refill the covered drinking water pot for the lane.",
    effect: "The pot is full and covered. Children drink safe water all day.",
    explanation:
      "Covered, shared drinking water prevents waterborne disease across many households.",
    healthDelta: 8,
    xpDelta: 20,
    coinsDelta: 8,
  },
  {
    id: "compost",
    emoji: "🌱",
    villager: "Aunty Sita",
    request: "Help repair the community compost pit lid.",
    effect: "No more flies. Wet waste turns into rich compost for the basti garden.",
    explanation:
      "A well-managed compost pit cuts basti waste by 40% and feeds shared gardens.",
    healthDelta: 10,
    xpDelta: 22,
    coinsDelta: 10,
  },
  {
    id: "bags",
    emoji: "🛍️",
    villager: "Shopkeeper Bhaiya",
    request: "Place a stack of reusable cloth bags at the shop entrance.",
    effect: "Neighbours skip plastic bags all week. Cows stay safe.",
    explanation:
      "One reusable bag replaces hundreds of plastic bags over its life.",
    healthDelta: 9,
    xpDelta: 20,
    coinsDelta: 10,
  },
  {
    id: "segregate",
    emoji: "♻️",
    villager: "Little Rani",
    request: "Help her separate today's household waste into wet and dry.",
    effect: "Waste truck sorts easier. Landfill load drops.",
    explanation:
      "Segregation at source is the single biggest lever for cleaner cities.",
    healthDelta: 8,
    xpDelta: 18,
    coinsDelta: 8,
  },
  {
    id: "carry",
    emoji: "💧",
    villager: "Grandma Lakshmi",
    request: "Carry her reusable water container up the stairs.",
    effect: "She smiles, blesses you. Neighbours notice, kindness spreads.",
    explanation:
      "Small acts of care for elders build the social trust that makes healthy communities work.",
    healthDelta: 7,
    xpDelta: 18,
    coinsDelta: 8,
  },
  {
    id: "playground",
    emoji: "🧒",
    villager: "The Children",
    request: "Join them in cleaning the playground before evening play.",
    effect: "Playground is safe. No glass, no plastic, no mosquitoes.",
    explanation:
      "Clean shared spaces = active, healthier children and stronger community bonds.",
    healthDelta: 10,
    xpDelta: 22,
    coinsDelta: 10,
  },
];

const TARGET = 4; // tasks required

function HelpCommunity() {
  const navigate = useNavigate();
  const { markDoveActivity, addReward, adjustHealth } = useGameState();
  const [done, setDone] = useState<string[]>([]);
  const [showing, setShowing] = useState<Task | null>(null);

  const finish = () => {
    markDoveActivity("help");
    navigate({ to: "/dove" });
  };

  const pick = (t: Task) => {
    addReward(t.xpDelta, t.coinsDelta);
    adjustHealth(t.healthDelta);
    setDone((d) => [...d, t.id]);
    setShowing(t);
  };

  const remaining = TARGET - done.length;

  return (
    <GameFrame>
      <HUD showBack />
      <div className="flex flex-1 flex-col px-5 py-4">
        <WoodPanel className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
            Activity 3 · Help Your Community
          </p>
          <p className="mt-1 text-sm font-bold text-amber-950">
            {done.length >= TARGET
              ? "You helped enough neighbours — the basti is glowing!"
              : `Choose ${remaining} more villager${remaining === 1 ? "" : "s"} to help. Each choice visibly improves Eco-Basti.`}
          </p>
          <div className="mt-2 flex justify-center gap-1">
            {Array.from({ length: TARGET }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-8 rounded-full ${
                  i < done.length ? "bg-emerald-500" : "bg-amber-900/20"
                }`}
              />
            ))}
          </div>
        </WoodPanel>

        {showing && (
          <div className="mt-3 rounded-3xl border-[3px] border-emerald-700 bg-emerald-50 p-4 text-center shadow-xl">
            <div className="text-4xl">🌟</div>
            <p className="mt-1 text-sm font-black text-emerald-900">You helped {showing.villager}!</p>
            <p className="mt-1 text-sm font-bold text-amber-950">{showing.effect}</p>
            <div className="mt-2 rounded-xl border-2 border-amber-700/40 bg-amber-50 p-2 text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700">
                Why it matters
              </p>
              <p className="mt-0.5 text-xs font-semibold text-amber-950">
                {showing.explanation}
              </p>
            </div>
            <div className="mt-2 text-xs font-black text-emerald-900">
              💚 +{showing.healthDelta} · ⭐ +{showing.xpDelta} · 🪙 +{showing.coinsDelta}
            </div>
            <button
              onClick={() => setShowing(null)}
              className="mt-2 rounded-full bg-emerald-600 px-4 py-1 text-sm font-bold text-white shadow"
            >
              {done.length >= TARGET ? "Done!" : "Pick next villager"}
            </button>
          </div>
        )}

        {!showing && done.length < TARGET && (
          <div className="mt-3 flex flex-col gap-2">
            {TASKS.filter((t) => !done.includes(t.id)).map((t) => (
              <button
                key={t.id}
                onClick={() => pick(t)}
                className="flex items-center gap-3 rounded-2xl border-[3px] border-amber-800 bg-amber-50 p-3 text-left shadow-[0_4px_0_#92400e] transition active:translate-y-1 active:shadow-none"
              >
                <div className="text-3xl">{t.emoji}</div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                    {t.villager}
                  </p>
                  <p className="text-sm font-black text-amber-950">"{t.request}"</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {done.length >= TARGET && !showing && (
          <div className="mt-4">
            <BigButton onClick={finish}>Back to Dove Hub 🕊️</BigButton>
          </div>
        )}
      </div>
    </GameFrame>
  );
}
