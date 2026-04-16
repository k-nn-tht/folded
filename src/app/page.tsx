import Link from "next/link";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { ArrowRight, FileSearch, Scale, SquarePen } from "lucide-react";

import { FeatureCard } from "@/components/marketing/feature-card";
import { Button } from "@/components/ui/button";

const features = [
  {
    eyebrow: "Import",
    title: "Paste an Instagram Reel URL",
    description: "RecipeLens routes the Reel through a configurable extraction pipeline instead of hiding ingestion logic inside components."
  },
  {
    eyebrow: "Edit",
    title: "Review structured recipe output",
    description: "Users can edit titles, ingredients, steps, and notes before saving anything to their dashboard."
  },
  {
    eyebrow: "Scale",
    title: "Adjust servings with deterministic math",
    description: "Fractions and decimals rescale cleanly while ambiguous ingredient quantities remain flagged for review."
  }
];

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-gradient-to-b from-sage/25 via-cream to-cream" />
      <div className="absolute inset-x-0 top-0 h-[540px] bg-hero-grid hero-grid opacity-60" />

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 lg:px-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-moss text-cream">RL</span>
            RecipeLens
          </div>

          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="outline">Sign in</Button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button>Open dashboard</Button>
              </Link>
            </SignedIn>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex items-center rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-moss shadow-sm">
              Portfolio-ready boilerplate
            </p>
            <h1 className="mt-8 max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-ink md:text-7xl">
              Turn Instagram Reels into clean recipes you can trust and edit.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate">
              RecipeLens ingests messy short-form recipe content, normalizes it into structured recipe data, and keeps the review step in human hands.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button size="lg">Sign in to start importing</Button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/dashboard">
                  <Button size="lg">Go to dashboard</Button>
                </Link>
              </SignedIn>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-ink">
                Explore features
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-[36px] border border-ink/10 bg-white/90 p-6 shadow-panel">
            <div className="rounded-[28px] bg-ink p-6 text-cream">
              <div className="flex items-center gap-3">
                <FileSearch className="h-5 w-5 text-sage" />
                <p className="text-sm font-medium">Import pipeline</p>
              </div>
              <p className="mt-4 text-2xl font-semibold">Instagram Reel URL in, recipe draft out.</p>
              <p className="mt-3 text-sm leading-6 text-sage">
                Provider-based extraction, schema validation, editable review, and dashboard persistence are already split into extension-friendly layers.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] bg-cream p-5">
                <SquarePen className="h-5 w-5 text-moss" />
                <h3 className="mt-4 text-lg font-semibold text-ink">Editable review</h3>
                <p className="mt-2 text-sm leading-6 text-slate">Fix missing ingredient quantities and cleanup step language before saving.</p>
              </div>
              <div className="rounded-[28px] bg-cream p-5">
                <Scale className="h-5 w-5 text-moss" />
                <h3 className="mt-4 text-lg font-semibold text-ink">Serving scaling</h3>
                <p className="mt-2 text-sm leading-6 text-slate">Deterministic fraction parsing supports quantities like 1/2 and 1 1/2.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Core v1 scope</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink md:text-4xl">Built for architecture and product clarity.</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </main>
  );
}
