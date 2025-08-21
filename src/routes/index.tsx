import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: () => {
    throw redirect({
      to: "/test/$id",
      params: {
        id: "ê",
      },
    });
  },
});

function RouteComponent() {
  return <div>Hello "/"!</div>;
}
