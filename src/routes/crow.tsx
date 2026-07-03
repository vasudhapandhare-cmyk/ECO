import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/crow")({
  component: () => <Outlet />,
});
