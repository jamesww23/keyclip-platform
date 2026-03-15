import { AppData, mockApps } from "@/data/mock-apps";

export interface PortfolioMetrics {
  totalMRR: number;
  mrrChange: number;
  avgRevenuePerUser: number;
  payingUserRate: number;
  healthScore: number;
  totalDAU: number;
  totalMAU: number;
  totalPayingUsers: number;
}

export interface AgentFinding {
  type: "risk" | "opportunity";
  app: string;
  appId: string;
  message: string;
  severity: "high" | "medium" | "low";
}

export interface WeeklyPriority {
  app: string;
  appId: string;
  action: string;
  impact: "high" | "medium" | "low";
  category: string;
}

export function getPortfolioMetrics(): PortfolioMetrics {
  const totalMRR = mockApps.reduce((sum, app) => sum + app.monthlyRevenue, 0);
  const previousMRR = mockApps.reduce((sum, app) => sum + app.previousMonthRevenue, 0);
  const mrrChange = ((totalMRR - previousMRR) / previousMRR) * 100;
  const totalMAU = mockApps.reduce((sum, app) => sum + app.mau, 0);
  const totalDAU = mockApps.reduce((sum, app) => sum + app.dau, 0);
  const totalPayingUsers = mockApps.reduce((sum, app) => sum + app.payingUsers, 0);
  const avgRevenuePerUser = totalMRR / totalMAU;
  const payingUserRate = (totalPayingUsers / totalMAU) * 100;
  const healthScore = Math.round(mockApps.reduce((s, a) => s + a.healthScore, 0) / mockApps.length);

  return {
    totalMRR,
    mrrChange: Math.round(mrrChange * 10) / 10,
    avgRevenuePerUser: Math.round(avgRevenuePerUser * 100) / 100,
    payingUserRate: Math.round(payingUserRate * 10) / 10,
    healthScore,
    totalDAU,
    totalMAU,
    totalPayingUsers,
  };
}

export function getAppHealthScore(app: AppData): number {
  return app.healthScore;
}

export function getAgentFindings(): AgentFinding[] {
  return [
    {
      type: "risk",
      app: "WordSprint",
      appId: "wordsprint",
      message: "High installs (8.5K/mo) but weak revenue per user ($0.16). Over-reliance on ad monetization (72%) with declining trend.",
      severity: "high",
    },
    {
      type: "risk",
      app: "FocusFlow",
      appId: "focusflow",
      message: "Monetization underperforms category benchmark by 22%. Current RPU ($0.50) could be $0.65+ with paywall optimization.",
      severity: "medium",
    },
    {
      type: "risk",
      app: "SnapNote",
      appId: "snapnote",
      message: "Growth is stable but slowing. Install volume plateauing at 2.1K/mo. Needs new acquisition channels.",
      severity: "low",
    },
    {
      type: "opportunity",
      app: "FocusFlow",
      appId: "focusflow",
      message: "Highest monetization upside in portfolio. Strong retention + subscription model = paywall test could lift MRR 25-30%.",
      severity: "high",
    },
    {
      type: "opportunity",
      app: "WordSprint",
      appId: "wordsprint",
      message: "Ad yield optimization (rewarded video, interstitial frequency) could improve RPU 40-60%. Largest user base to monetize.",
      severity: "high",
    },
    {
      type: "opportunity",
      app: "SnapNote",
      appId: "snapnote",
      message: "Best retention in portfolio (D30: 24%). Pricing tier experiment or annual plan could improve LTV significantly.",
      severity: "medium",
    },
  ];
}

export function getWeeklyPriorities(): WeeklyPriority[] {
  return [
    {
      app: "FocusFlow",
      appId: "focusflow",
      action: "Test paywall placement changes — move trial prompt to session 3",
      impact: "high",
      category: "Monetization",
    },
    {
      app: "WordSprint",
      appId: "wordsprint",
      action: "Review ad monetization funnel — audit rewarded video placement and frequency",
      impact: "high",
      category: "Monetization",
    },
    {
      app: "SnapNote",
      appId: "snapnote",
      action: "Reassess pricing page — A/B test annual vs monthly emphasis",
      impact: "medium",
      category: "Pricing",
    },
    {
      app: "Portfolio",
      appId: "",
      action: "Compare RPU across apps and identify cross-portfolio pricing insights",
      impact: "medium",
      category: "Strategy",
    },
  ];
}

export function getAutonomousTasks() {
  return [
    {
      id: "1",
      app: "FocusFlow",
      appId: "focusflow",
      task: "Launch paywall A/B test — variant: trial prompt at session 3 vs session 5",
      status: "ready" as const,
      impact: "high" as const,
      category: "Monetization",
    },
    {
      id: "2",
      app: "WordSprint",
      appId: "wordsprint",
      task: "Review monetization funnel — map ad touchpoints and revenue per session",
      status: "ready" as const,
      impact: "high" as const,
      category: "Revenue",
    },
    {
      id: "3",
      app: "SnapNote",
      appId: "snapnote",
      task: "Audit pricing page conversion — compare against utility app benchmarks",
      status: "ready" as const,
      impact: "medium" as const,
      category: "Pricing",
    },
    {
      id: "4",
      app: "Portfolio",
      appId: "",
      task: "Generate weekly revenue per user comparison report across all apps",
      status: "ready" as const,
      impact: "medium" as const,
      category: "Analytics",
    },
    {
      id: "5",
      app: "WordSprint",
      appId: "wordsprint",
      task: "Analyze D7 retention drop — identify churning user segments",
      status: "ready" as const,
      impact: "medium" as const,
      category: "Retention",
    },
  ];
}
