import { Card } from "@/components/ui/card";

export function FeatureCard({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="bg-white/90">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">{eyebrow}</p>
      <h3 className="mt-4 text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate">{description}</p>
    </Card>
  );
}
