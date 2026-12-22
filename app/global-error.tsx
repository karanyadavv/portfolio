"use client";

import PostHogInit from "@/components/posthog-init";
import { captureException } from "@/lib/analytics";
import NextError from "next/error";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <PostHogInit />
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
