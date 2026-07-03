import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BigButton, GameFrame, WoodPanel } from "@/components/GameFrame";
import { useGameState, type Avatar } from "@/lib/game-state";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Create Profile — Eco-Basti" }] }),
  component: Profile,
});

const AVATARS: { id: Avatar; emoji: string; label: string }[] = [
  { id: "boy", emoji: "👦", label: "Boy" },
  { id: "girl", emoji: "👧", label: "Girl" },
  { id: "custom", emoji: "🧒", label: "Custom" },
];

const RANDOM_NAMES = ["Leaf", "River", "Sunny", "Sage", "Sprout", "Willow", "Robin", "Pebble"];

function Profile() {
  const navigate = useNavigate();
  const { state, update } = useGameState();
  const [name, setName] = useState(state.name);
  const [avatar, setAvatar] = useState<Avatar>(state.avatar);

  const submit = () => {
    const finalName = name.trim() || RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    update({ name: finalName, avatar });
    navigate({ to: "/intro" });
  };

  return (
    <GameFrame>
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-10">
        <h1 className="mb-5 text-center text-3xl font-black text-emerald-900 drop-shadow" style={{ fontFamily: "Georgia, serif" }}>
          Who are you, Guardian?
        </h1>
        <WoodPanel className="w-full space-y-5">
          <label className="block">
            <span className="mb-1 block text-sm font-bold text-amber-900">Player Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={16}
              placeholder="Enter your name"
              className="w-full rounded-xl border-2 border-amber-700 bg-amber-50 px-4 py-3 text-lg font-bold text-amber-950 outline-none focus:border-emerald-600"
            />
          </label>
          <div>
            <span className="mb-2 block text-sm font-bold text-amber-900">Choose your avatar</span>
            <div className="grid grid-cols-3 gap-3">
              {AVATARS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAvatar(a.id)}
                  className={`flex flex-col items-center gap-1 rounded-2xl border-[3px] p-3 transition ${
                    avatar === a.id
                      ? "border-emerald-600 bg-emerald-50 shadow-[0_0_0_4px_rgba(16,185,129,0.3)]"
                      : "border-amber-700/40 bg-white/60"
                  }`}
                >
                  <span className="text-4xl">{a.emoji}</span>
                  <span className="text-xs font-bold text-amber-900">{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </WoodPanel>
        <div className="mt-5 w-full space-y-3">
          <BigButton onClick={submit}>Continue ➡</BigButton>
          <BigButton
            variant="secondary"
            onClick={() => {
              setName(RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)]);
              setAvatar(AVATARS[Math.floor(Math.random() * AVATARS.length)].id);
            }}
          >
            🎲 Random Avatar
          </BigButton>
        </div>
      </div>
    </GameFrame>
  );
}
