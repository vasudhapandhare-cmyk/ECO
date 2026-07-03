import { createFileRoute } from "@tanstack/react-router";
import { ScenarioPlayer } from "@/components/Scenario";
import { DEER } from "@/lib/scenarios";

export const Route = createFileRoute("/deer/plant")({
  head: () => ({ meta: [{ title: "Deer Decisions" }] }),
  component: () => <ScenarioPlayer config={DEER} />,
});
