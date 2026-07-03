import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import splashBg from "@/assets/splash-village.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eco-Basti: Guardians of Change" },
      { name: "description", content: "An educational adventure game teaching kids healthy habits, sustainability and community." },
      { property: "og:title", content: "Eco-Basti: Guardians of Change" },
      { property: "og:description", content: "Disney-Pixar inspired educational adventure for ages 8-14." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const messages = ["Planting Trees...", "Cleaning Rivers...", "Building Healthy Habits...", "Preparing Eco-Basti..."];
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 3200;
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / duration) * 100);
      setProgress(p);
      setMsgIdx(Math.min(messages.length - 1, Math.floor((p / 100) * messages.length)));
      if (p >= 100) {
        clearInterval(id);
        navigate({ to: "/welcome" });
      }
    }, 60);
    return () => clearInterval(id);
  }, [navigate]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-sky-300">
      <img
        src={splashBg}
        alt="Eco-Basti village"
        className="absolute inset-0 h-full w-full object-cover"
        width={768}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-900/10 to-emerald-900/60" />
      {/* Floating leaves */}
      {[...Array(8)].map((_, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-3xl"
          style={{
            left: `${(i * 13) % 90 + 5}%`,
            top: `${(i * 17) % 70 + 10}%`,
            animation: `float ${4 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {i % 3 === 0 ? "🍃" : i % 3 === 1 ? "🦋" : "🌸"}
        </span>
      ))}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col items-center justify-between px-6 py-12">
        <div className="mt-12 text-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
          <h1
            className="text-6xl font-black tracking-tight text-white"
            style={{ fontFamily: "Georgia, serif", textShadow: "0 4px 0 #065f46, 0 8px 24px rgba(0,0,0,0.4)" }}
          >
            ECO<span className="text-amber-300">-</span>BASTI
          </h1>
          <p className="mt-2 text-lg font-bold italic text-amber-100">Guardians of Change</p>
        </div>
        <div className="w-full max-w-xs space-y-3">
          <p className="text-center text-base font-bold italic text-white drop-shadow-md">
            🌱 {messages[msgIdx]}
          </p>
          <div className="h-4 w-full overflow-hidden rounded-full border-2 border-emerald-900/60 bg-black/30 backdrop-blur">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lime-300 via-emerald-400 to-emerald-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
          50% { transform: translateY(-20px) rotate(15deg); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
