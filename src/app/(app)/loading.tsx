import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";

export default function AppLoading() {
  return (
    <AppShell currentPath="/dashboard">
      <div className="grid gap-6">
        <Card className="h-48 animate-pulse bg-white/70">
          <div />
        </Card>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Card className="h-64 animate-pulse bg-white/70">
            <div />
          </Card>
          <Card className="h-64 animate-pulse bg-white/70">
            <div />
          </Card>
          <Card className="h-64 animate-pulse bg-white/70">
            <div />
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
