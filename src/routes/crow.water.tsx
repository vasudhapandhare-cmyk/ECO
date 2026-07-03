import { createFileRoute } from "@tanstack/react-router";
import { ScenarioPlayer } from "@/components/Scenario";
import { CROW } from "@/lib/scenarios";

export const Route = createFileRoute("/crow/water")({
  head: () => ({ meta: [{ title: "Crow Decisions" }] }),
  component: () => <ScenarioPlayer config={CROW} />,
});
