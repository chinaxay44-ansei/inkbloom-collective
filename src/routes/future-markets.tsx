import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/future-markets")({
  beforeLoad: () => {
    throw redirect({
      to: "/capabilities",
      hash: "future-markets",
      replace: true,
      statusCode: 301,
    });
  },
});
