import { isRouteErrorResponse, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div style={{ color: "red" }}>
        <h1>Whoops, looks like there was an error</h1>
        <h1>
          {error.status} {error.statusText}
        </h1>
      </div>
    );
  }
}
