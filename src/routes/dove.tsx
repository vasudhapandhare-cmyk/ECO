import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/dove")({
  component: () => <Outlet />,
});
