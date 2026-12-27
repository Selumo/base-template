"use client";

import React from "react";
import { Button } from "@/shared/ui/primitives/button";
import { captureExceptionToGlitchTip } from "@/shared/integrations/glitchtip";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    void captureExceptionToGlitchTip(error, { digest: error.digest, boundary: "app-error" });
  }, [error]);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold">문제가 발생했습니다</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        일시적인 오류가 발생했습니다. 에러는 자동으로 기록되었으며 잠시 후 다시 시도해 주세요.
      </p>
      <Button onClick={reset} className="mt-6">
        다시 시도
      </Button>
    </main>
  );
}
