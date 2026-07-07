import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/sustainability")({
  beforeLoad: () => {
    throw redirect({
      to: "/capabilities",
      hash: "sustainability",
      replace: true,
      statusCode: 301,
    });
  },
});
