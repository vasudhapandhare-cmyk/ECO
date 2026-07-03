import { createFileRoute } from "@tanstack/react-router";
import { ScenarioPlayer } from "@/components/Scenario";
import { MOUSE } from "@/lib/scenarios";

export const Route = createFileRoute("/mouse/recycle")({
  head: () => ({ meta: [{ title: "Mouse Decisions" }] }),
  component: () => <ScenarioPlayer config={MOUSE} />,
});
