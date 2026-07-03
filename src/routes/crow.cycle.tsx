import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/crow/cycle")({
  component: () => <Navigate to="/crow/water" />,
});
