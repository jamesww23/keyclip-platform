"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Layers,
  Plug,
  TrendingUp,
  Zap,
  Target,
  ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/landing/animated-section";
import { StatsCounter } from "@/components/landing/stats-counter";
import { DashboardMockup } from "@/components/landing/dashboard-mockup";

const features = [
  {
    icon: Layers,
    title: "Portfolio Intelligence",
    description:
      "See all your apps in one view. Unified KPIs, revenue trends, and health scores across your entire portfolio.",
  },
  {
    icon: Bot,
    title: "AI Operator Assistant",
    description:
      "Ask portfolio-aware questions and get direct, actionable recommendations. Not generic AI — operator-grade insight.",
  },
  {
    icon: Target,
    title: "Revenue Per User Focus",
    description:
      "Keyclip prioritizes RPU, conversion rates, and monetization efficiency across apps. Every recommendation is tied to revenue impact.",
  },
  {
    icon: Plug,
    title: "Connect Your Stack",
    description:
      "Firebase, RevenueCat, App Store Connect, Google Play — connect once, operate everywhere. One operating layer.",
  },
  {
    icon: ListChecks,
    title: "Advisory Mode",
    description:
      "Weekly operating tasks generated from your data. Not autonomous execution — informed recommendations you review and decide on.",
  },
  {
    icon: TrendingUp,
    title: "App-Level Diagnosis",
    description:
      "Drill into any app to understand why it needs attention, what Keyclip recommends, and what actions to take next.",
  },
];

const painPoints = [
  {
    tool: "Analytics",
    examples: "Firebase, Mixpanel, Amplitude",
    icon: BarChart3,
  },
  {
    tool: "Monetization",
    examples: "RevenueCat, AdMob, Stripe",
    icon: TrendingUp,
  },
  {
    tool: "Distribution",
    examples: "App Store Connect, Google Play",
    icon: Layers,
  },
  {
    tool: "Marketing",
    examples: "Google Ads, ASO tools, Social",
    icon: Zap,
  },
];

const workflowSteps = [
  { step: "1", label: "Portfolio State", description: "Unified view of all your apps, metrics, and trends" },
  { step: "2", label: "AI Diagnosis", description: "Keyclip identifies risks, gaps, and opportunities" },
  { step: "3", label: "Prioritization", description: "Ranked recommendations based on revenue impact" },
  { step: "4", label: "Suggested Actions", description: "Specific, testable actions for each app" },
  { step: "5", label: "Operator Review", description: "You decide what to execute. Advisory, not autonomous." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-white">
              K
            </div>
            <span className="text-lg font-semibold tracking-tight">Keyclip</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/connect">
              <Button variant="ghost" size="sm">
                Integrations
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">
                Open Dashboard
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 to-white" />
        <div className="pointer-events-none absolute left-1/4 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-20 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-emerald-100/30 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-40 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-violet-100/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-24 md:pt-32">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            {/* Left: Text */}
            <div className="text-center md:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm text-zinc-600 shadow-sm">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                AI Operating Platform for Indie Developers
              </div>
              <h1 className="text-5xl font-bold tracking-tight text-zinc-900 md:text-6xl lg:text-7xl">
                Run your app portfolio
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500 bg-clip-text text-transparent">
                  with AI.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-500 md:mx-0 md:text-xl">
                Keyclip helps indie app developers manage multiple apps by turning
                fragmented app data into priorities, recommendations, and daily
                operating support.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
                <Link href="/dashboard">
                  <Button size="lg" className="h-12 px-8 text-base">
                    View Portfolio Demo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/connect">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 px-8 text-base"
                  >
                    Connect Data Sources
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Dashboard Mockup */}
            <div className="order-first md:order-last">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="border-y border-zinc-100 bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <StatsCounter />
        </div>
      </section>

      {/* Problem Statement */}
      <section className="border-b border-zinc-100 bg-zinc-50/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
                Your tools are fragmented.
                <br />
                Your apps deserve a single operating layer.
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-500">
                Indie developers use separate tools for analytics, monetization,
                acquisition, and release workflows. Keyclip acts as the operating
                layer above those tools, helping small teams decide where to focus
                and what to do next.
              </p>
            </div>
          </AnimatedSection>
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {painPoints.map((point, i) => (
              <AnimatedSection key={point.tool} delay={i * 100}>
                <Card className="border-zinc-200/60 bg-white text-center">
                  <CardContent className="p-5">
                    <point.icon className="mx-auto mb-3 h-6 w-6 text-zinc-400" />
                    <p className="font-medium text-zinc-900">{point.tool}</p>
                    <p className="mt-1 text-xs text-zinc-400">{point.examples}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={400}>
            <div className="mx-auto mt-6 flex max-w-3xl items-center justify-center gap-2">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-200" />
              <div className="rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm font-medium text-zinc-600 shadow-sm">
                Unified in Keyclip
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-200" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Operating Workflow */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
                From data to decision in five steps
              </h2>
              <p className="mt-4 text-zinc-500">
                Keyclip doesn&apos;t just show you data. It tells you what to do next.
              </p>
            </div>
          </AnimatedSection>

          {/* Desktop: horizontal layout */}
          <AnimatedSection delay={200}>
            <div className="mx-auto mt-12 hidden max-w-4xl items-start justify-center md:flex">
              {workflowSteps.map((step, i) => (
                <div key={step.step} className="flex items-start">
                  <div className="flex flex-col items-center text-center" style={{ width: "140px" }}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                      {step.step}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-zinc-900">{step.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{step.description}</p>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className="mt-5 flex items-center px-1">
                      <div className="h-px w-8 bg-gradient-to-r from-zinc-300 to-zinc-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Mobile: vertical layout */}
          <div className="mx-auto mt-12 flex max-w-xs flex-col items-center gap-0 md:hidden">
            {workflowSteps.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100}>
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                    {step.step}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-zinc-900">{step.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{step.description}</p>
                  {i < workflowSteps.length - 1 && (
                    <div className="my-3 h-6 w-px bg-gradient-to-b from-zinc-300 to-zinc-200" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-zinc-100 bg-zinc-50/30 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
                Your AI-powered second-in-command
              </h2>
              <p className="mt-4 text-zinc-500">
                Not another dashboard. An operating brain for your app business.
              </p>
            </div>
          </AnimatedSection>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 100}>
                <Card className="group relative overflow-hidden border-zinc-200/60 bg-white transition-all hover:border-zinc-300 hover:shadow-md">
                  <div className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 opacity-0 transition-opacity group-hover:opacity-100" />
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-zinc-950 py-20">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        <AnimatedSection>
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Stop context-switching.
              <br />
              Start operating.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-zinc-400">
              See how Keyclip turns your fragmented app data into a unified
              operating view with AI-powered recommendations.
            </p>
            <div className="mt-8">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="h-12 bg-white px-8 text-base text-zinc-900 hover:bg-zinc-100"
                >
                  Launch Demo Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 bg-white py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-900 text-xs font-bold text-white">
              K
            </div>
            Keyclip — Prototype Demo
          </div>
          <p className="text-sm text-zinc-400">
            Built for indie app developers
          </p>
        </div>
      </footer>
    </div>
  );
}
