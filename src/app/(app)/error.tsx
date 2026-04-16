"use client";

import { useEffect } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AppError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <AppShell currentPath="/dashboard">
      <Card>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Something broke</p>
        <h1 className="mt-3 text-3xl font-semibold text-ink">The protected app shell hit an error.</h1>
        <p className="mt-4 text-sm leading-6 text-slate">
          Check your environment variables, database connection, and Clerk setup. Then retry.
        </p>
        <div className="mt-6">
          <Button onClick={reset}>Try again</Button>
        </div>
      </Card>
    </AppShell>
  );
}
