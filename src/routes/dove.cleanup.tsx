import { useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/dove/cleanup")({
  head: () => ({ meta: [{ title: "Community Clean-Up" }] }),
  component: Cleanup,
});

type Bin = "wet" | "dry" | "plastic" | "hazard";

type Item = {
  id: number;
  emoji: string;
  label: string;
  bin: Bin;
  top: number;
  left: number;
};

const CATALOG: Omit<Item, "id" | "top" | "left">[] = [
  { emoji: "🍌", label: "Banana peel", bin: "wet" },
  { emoji: "🍎", label: "Apple core", bin: "wet" },
  { emoji: "🥬", label: "Vegetable scraps", bin: "wet" },
  { emoji: "📰", label: "Newspaper", bin: "dry" },
  { emoji: "📦", label: "Cardboard", bin: "dry" },
  { emoji: "🧴", label: "Plastic bottle", bin: "plastic" },
  { emoji: "🛍️", label: "Plastic bag", bin: "plastic" },
  { emoji: "🥤", label: "Plastic cup", bin: "plastic" },
  { emoji: "🔋", label: "Battery", bin: "hazard" },
  { emoji: "💊", label: "Old medicine", bin: "hazard" },
  { emoji: "🧪", label: "Chemical bottle", bin: "hazard" },
];

const BINS: { id: Bin; emoji: string; label: string; color: string }[] = [
  { id: "wet", emoji: "🟢", label: "Wet", color: "bg-emerald-500" },
  { id: "dry", emoji: "🟡", label: "Dry", color: "bg-amber-400" },
  { id: "plastic", emoji: "🔵", label: "Plastic", color: "bg-sky-500" },
  { id: "hazard", emoji: "🔴", label: "Hazard", color: "bg-rose-600" },
];

function randomItem(id: number): Item {
  const t = CATALOG[Math.floor(Math.random() * CATALOG.length)];
  return {
    id,
    ...t,
    top: 10 + Math.random() * 60,
    left: 5 + Math.random() * 80,
  };
}

function Cleanup() {
  const navigate = useNavigate();
  const { markDoveActivity, addReward, adjustHealth } = useGameState();
  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);
  const [time, setTime] = useState(90);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<{ text: string; good: boolean } | null>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (phase !== "play") return;
    const seed: Item[] = [];
    for (let i = 0; i < 5; i++) seed.push(randomItem(nextId.current++));
    setItems(seed);
  }, [phase]);

  useEffect(() => {
    if (phase !== "play") return;
    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
      setItems((cur) => {
        if (cur.length < 6 && Math.random() > 0.4) {
          return [...cur, randomItem(nextId.current++)];
        }
        return cur;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "play" && time === 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time, phase]);

  const finish = () => {
    setPhase("done");
    const xp = 40 + correct * 6 + maxCombo * 4;
    const coins = 20 + correct * 3;
    addReward(xp, coins);
    adjustHealth(Math.min(15, 4 + correct - mistakes));
    markDoveActivity("cleanup");
  };

  const dropInto = (bin: Bin) => {
    if (!selected) return;
    const isRight = selected.bin === bin;
    if (isRight) {
      setCorrect((c) => c + 1);
      setCombo((c) => {
        const next = c + 1;
        setMaxCombo((m) => Math.max(m, next));
        return next;
      });
      const bonus = combo >= 2 ? " 🔥 COMBO!" : "";
      setScore((s) => s + 10 + combo * 2);
      setFlash({ text: `+${10 + combo * 2} ${selected.label} sorted!${bonus}`, good: true });
    } else {
      setMistakes((m) => m + 1);
      setCombo(0);
      setFlash({ text: `${selected.label} is not ${bin} waste`, good: false });
    }
    setItems((cur) => cur.filter((i) => i.id !== selected.id));
    setSelected(null);
    setTimeout(() => setFlash(null), 900);
  };

  if (phase === "intro") {
    return (
      <GameFrame>
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-4">
          <div className="text-7xl">🧹</div>
          <WoodPanel className="mt-3 w-full text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Activity 2
            </p>
            <h1 className="mt-1 text-2xl font-black text-emerald-800">
              Community Clean-Up
            </h1>
            <p className="mt-2 text-sm font-bold text-amber-950">
              Litter is appearing in the basti! Tap each item, then tap the correct bin:
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-left text-xs font-bold text-amber-950">
              <span>🟢 Wet — food scraps</span>
              <span>🟡 Dry — paper, cardboard</span>
              <span>🔵 Plastic — bottles, bags</span>
              <span>🔴 Hazard — batteries, meds</span>
            </div>
            <p className="mt-3 text-xs font-semibold text-emerald-800">
              ⏱ 90 seconds · 🔥 Chain correct sorts for combo bonuses!
            </p>
            <div className="mt-4">
              <BigButton onClick={() => setPhase("play")}>Start Cleaning ▶</BigButton>
            </div>
          </WoodPanel>
        </div>
      </GameFrame>
    );
  }

  if (phase === "done") {
    return (
      <GameFrame>
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-4">
          <div className="text-7xl">✨</div>
          <WoodPanel className="mt-3 w-full text-center">
            <h1 className="text-2xl font-black text-emerald-800">Lanes cleaner!</h1>
            <p className="mt-1 text-sm font-bold text-amber-900">
              You sorted <b>{correct}</b> items correctly · {mistakes} mistakes
            </p>
            <p className="mt-1 text-sm font-bold text-amber-900">
              🔥 Best combo: <b>{maxCombo}</b> · Score: <b>{score}</b>
            </p>
            <p className="mt-2 text-xs font-semibold text-emerald-800">
              Cows are safer. Drains flow. Eco-Basti thanks you!
            </p>
            <div className="mt-4">
              <BigButton onClick={() => navigate({ to: "/dove" })}>
                Back to Dove Hub 🕊️
              </BigButton>
            </div>
          </WoodPanel>
        </div>
      </GameFrame>
    );
  }

  return (
    <GameFrame>
      <HUD showBack />
      <div className="flex flex-1 flex-col px-3 py-2">
        <div className="mb-2 flex items-center justify-between rounded-2xl border-2 border-amber-800 bg-amber-50 px-3 py-1 text-sm font-black text-amber-950">
          <span>⏱ {time}s</span>
          <span>✅ {correct}</span>
          <span>🔥 x{combo}</span>
          <span>⭐ {score}</span>
        </div>

        <div className="relative flex-1 overflow-hidden rounded-3xl border-[3px] border-amber-900/60 bg-gradient-to-b from-amber-100 to-emerald-100 shadow-inner">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => setSelected(it)}
              style={{ top: `${it.top}%`, left: `${it.left}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 text-3xl drop-shadow transition ${
                selected?.id === it.id ? "scale-125 ring-4 ring-emerald-500 rounded-full" : "hover:scale-110"
              }`}
              aria-label={it.label}
            >
              {it.emoji}
            </button>
          ))}
          {flash && (
            <div
              className={`pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full px-3 py-1 text-sm font-black shadow-lg ${
                flash.good ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
              }`}
              style={{ animation: "pop 0.9s ease-out" }}
            >
              {flash.text}
            </div>
          )}
          {items.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-emerald-800">
              Lane is clear — more coming!
            </div>
          )}
        </div>

        <div className="mt-2 text-center text-xs font-bold text-amber-900">
          {selected ? `Selected: ${selected.emoji} ${selected.label} — tap correct bin` : "Tap a litter item to pick it up"}
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {BINS.map((b) => (
            <button
              key={b.id}
              onClick={() => dropInto(b.id)}
              disabled={!selected}
              className={`rounded-2xl border-[3px] border-amber-900 py-3 text-white font-black shadow-[0_4px_0_#78350f] transition active:translate-y-1 active:shadow-none disabled:opacity-60 ${b.color}`}
            >
              <div className="text-2xl">{b.emoji}</div>
              <div className="text-[10px] uppercase tracking-wider">{b.label}</div>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes pop {0%{transform:translate(-50%,-10px);opacity:0}20%{opacity:1}100%{transform:translate(-50%,-30px);opacity:0}}`}</style>
    </GameFrame>
  );
}
