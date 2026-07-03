import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import damaged from "@/assets/damaged-village.jpg";
import tortoise from "@/assets/tortoise.png";
import { BigButton } from "@/components/GameFrame";

export const Route = createFileRoute("/intro")({
  head: () => ({ meta: [{ title: "The Story Begins — Eco-Basti" }] }),
  component: Intro,
});

const LINES = [
  "Hello, friend!",
  "Welcome to Eco-Basti.",
  "Our village needs help...",
  "Together we can make Eco-Basti healthy, green, and happy again.",
  "Let's begin our first mission!",
];

function Intro() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const last = i === LINES.length - 1;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-800">
      <img src={damaged} alt="A damaged village" className="absolute inset-0 h-full w-full object-cover opacity-90" width={768} height={1024} />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-transparent to-slate-900/80" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col items-center justify-end px-5 py-8">
        <img
          src={tortoise}
          alt="Tortoise"
          className="h-44 w-44 drop-shadow-[0_8px_20px_rgba(0,0,0,0.7)]"
          style={{ animation: "breathe 3s ease-in-out infinite" }}
          width={768}
          height={768}
        />
        <div className="mt-2 w-full rounded-3xl border-[3px] border-amber-900 bg-gradient-to-b from-amber-50 to-amber-100 p-5 shadow-2xl">
          <p className="min-h-[5rem] text-center text-xl font-bold leading-snug text-amber-950">
            {LINES[i]}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-amber-800">
            <span>{i + 1} / {LINES.length}</span>
            <button onClick={() => navigate({ to: "/map" })} className="underline">Skip ⏭</button>
          </div>
        </div>
        <div className="mt-4 w-full">
          <BigButton onClick={() => (last ? navigate({ to: "/map" }) : setI(i + 1))}>
            {last ? "Begin Adventure 🌱" : "Next ➡"}
          </BigButton>
        </div>
      </div>
      <style>{`@keyframes breathe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }`}</style>
    </div>
  );
}
