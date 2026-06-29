import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/sustainability")({
  beforeLoad: () => {
    throw redirect({
      to: "/about",
      hash: "sustainability",
      replace: true,
      statusCode: 301,
    });
  },
});
