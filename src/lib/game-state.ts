import { useEffect, useState, useCallback } from "react";

export type Avatar = "boy" | "girl" | "custom";

export type GameState = {
  name: string;
  avatar: Avatar;
  xp: number;
  coins: number;
  level: number;
  health: number; // Eco-Basti Health Meter 0–100
  completedModules: string[];
  unlockedModules: string[];
  achievements: string[];
  pledges: string[]; // sustainable actions the child commits to at end of each module
  doveActivities: string[]; // sub-activities completed within the Dove module
};

const KEY = "eco-basti-state";

const DEFAULT_STATE: GameState = {
  name: "",
  avatar: "boy",
  xp: 0,
  coins: 0,
  level: 1,
  health: 55,
  completedModules: [],
  unlockedModules: ["tortoise"],
  achievements: [],
  pledges: [],
  doveActivities: [],
};

function read(): GameState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

function write(state: GameState) {
  window.localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("eco-basti-state-change"));
}

function clamp(n: number, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, n));
}

export function useGameState() {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);

  useEffect(() => {
    setState(read());
    const handler = () => setState(read());
    window.addEventListener("eco-basti-state-change", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("eco-basti-state-change", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const update = useCallback(
    (patch: Partial<GameState> | ((s: GameState) => Partial<GameState>)) => {
      const current = read();
      const delta = typeof patch === "function" ? patch(current) : patch;
      const next = { ...current, ...delta };
      next.level = Math.max(1, Math.floor(next.xp / 100) + 1);
      next.health = clamp(next.health);
      write(next);
      setState(next);
    },
    []
  );

  const addReward = useCallback(
    (xp: number, coins: number) => {
      update((s) => ({ xp: Math.max(0, s.xp + xp), coins: Math.max(0, s.coins + coins) }));
    },
    [update]
  );

  const adjustHealth = useCallback(
    (delta: number) => {
      update((s) => ({ health: clamp(s.health + delta) }));
    },
    [update]
  );

  const addPledge = useCallback(
    (text: string) => {
      update((s) => ({ pledges: s.pledges.includes(text) ? s.pledges : [...s.pledges, text] }));
    },
    [update]
  );

  const completeModule = useCallback(
    (id: string, nextUnlock?: string, achievement?: string) => {
      update((s) => {
        const completedModules = s.completedModules.includes(id)
          ? s.completedModules
          : [...s.completedModules, id];
        const unlockedModules =
          nextUnlock && !s.unlockedModules.includes(nextUnlock)
            ? [...s.unlockedModules, nextUnlock]
            : s.unlockedModules;
        const achievements =
          achievement && !s.achievements.includes(achievement)
            ? [...s.achievements, achievement]
            : s.achievements;
        return { completedModules, unlockedModules, achievements };
      });
    },
    [update]
  );
  const markDoveActivity = useCallback(
    (id: string) => {
      update((s) => ({
        doveActivities: s.doveActivities.includes(id)
          ? s.doveActivities
          : [...s.doveActivities, id],
      }));
    },
    [update]
  );

  return {
    state,
    update,
    addReward,
    adjustHealth,
    addPledge,
    completeModule,
    markDoveActivity,
  };
}
