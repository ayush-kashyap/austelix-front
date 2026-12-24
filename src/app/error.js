"use client";

import { useEffect } from "react";
import ErrorPage from "@/components/error-page";

export default function Error({ error, unstable_retry: retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorPage
      title="Something went wrong"
      text="This page didn't load properly. Try again, or contact us if it keeps happening."
      primary={{ onClick: () => retry(), label: "Try again" }}
    />
  );
}
