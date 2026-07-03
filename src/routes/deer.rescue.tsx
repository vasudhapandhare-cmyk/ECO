import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/deer/rescue")({
  component: () => <Navigate to="/deer/plant" />,
});
