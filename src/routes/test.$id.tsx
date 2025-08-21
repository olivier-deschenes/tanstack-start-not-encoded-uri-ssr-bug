import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/test/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();

  return (
    <div>
      <h1>Hello "/test/$id"!</h1>
      <Link to="/test/$id" params={params}>
        (Link to ê)
      </Link>
    </div>
  );
}
