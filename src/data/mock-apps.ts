export interface AppRecommendation {
  id: string;
  recommendation: string;
  why: string;
  impactArea: string;
  priority: "high" | "medium" | "low";
}

export interface TaskHistoryItem {
  id: string;
  task: string;
  date: string;
  status: "completed" | "in-progress" | "suggested";
  outcome?: string;
}

export interface AppData {
  id: string;
  name: string;
  category: string;
  platform: "iOS" | "Android" | "Web" | "iOS & Android" | "Cross-platform";
  icon: string;
  color: string;
  monthlyRevenue: number;
  previousMonthRevenue: number;
  monthlyInstalls: number;
  dau: number;
  mau: number;
  payingUsers: number;
  payingUserRate: number;
  revenuePerUser: number;
  conversionRate: number;
  adMonetizationShare: number;
  subscriptionShare: number;
  retentionD1: number;
  retentionD7: number;
  retentionD30: number;
  growthTrend: "up" | "down" | "stable";
  growthPercent: number;
  topIssue: string;
  topOpportunity: string;
  benchmarkGap: string;
  healthScore: number;
  agentStatus: "monitoring" | "action-needed" | "optimizing";
  recommendations: AppRecommendation[];
  taskHistory: TaskHistoryItem[];
  rpuHistory: { month: string; rpu: number }[];
  revenueHistory: { month: string; revenue: number }[];
}

export const mockApps: AppData[] = [
  {
    id: "focusflow",
    name: "FocusFlow",
    category: "Productivity",
    platform: "iOS & Android",
    icon: "⏱",
    color: "#6366f1",
    monthlyRevenue: 4200,
    previousMonthRevenue: 3900,
    monthlyInstalls: 3200,
    dau: 1850,
    mau: 8400,
    payingUsers: 420,
    payingUserRate: 5.0,
    revenuePerUser: 0.50,
    conversionRate: 5.0,
    adMonetizationShare: 15,
    subscriptionShare: 85,
    retentionD1: 42,
    retentionD7: 28,
    retentionD30: 18,
    growthTrend: "up",
    growthPercent: 7.7,
    topIssue: "Monetization underperforms category benchmark by 22%",
    topOpportunity: "Highest monetization upside — paywall optimization could lift RPU 30%+",
    benchmarkGap: "RPU $0.50 vs $0.65 benchmark (-23%)",
    healthScore: 78,
    agentStatus: "optimizing",
    recommendations: [
      {
        id: "ff-1",
        recommendation: "Move paywall prompt from onboarding to session 3",
        why: "Users who reach session 3 convert at 2.4x the rate. Current onboarding paywall has 2.1% conversion — session 3 placement benchmarks at 5.1% in productivity apps.",
        impactArea: "Conversion rate → MRR",
        priority: "high",
      },
      {
        id: "ff-2",
        recommendation: "Introduce annual pricing tier at 17% discount",
        why: "85% subscription model with 18% D30 retention. Annual plans reduce churn 40% and increase LTV. Category leaders show 35-45% annual plan adoption.",
        impactArea: "LTV → Revenue stability",
        priority: "medium",
      },
      {
        id: "ff-3",
        recommendation: "Add streak-based engagement notification at Day 5",
        why: "D7 retention drops from 42% (D1) to 28%. A targeted re-engagement at Day 5 can recover 8-12% of users who would otherwise churn.",
        impactArea: "Retention → DAU",
        priority: "medium",
      },
    ],
    taskHistory: [
      { id: "fft-1", task: "Reviewed paywall conversion funnel", date: "Mar 10", status: "completed", outcome: "Identified session 3 as optimal paywall trigger point" },
      { id: "fft-2", task: "Analyzed benchmark gap against productivity category", date: "Mar 8", status: "completed", outcome: "RPU gap is 23% — primarily from conversion, not pricing" },
      { id: "fft-3", task: "Launch paywall A/B test (session 3 vs session 5)", date: "Mar 12", status: "in-progress" },
      { id: "fft-4", task: "Evaluate annual pricing tier viability", date: "Mar 14", status: "suggested" },
    ],
    rpuHistory: [
      { month: "Sep", rpu: 0.39 },
      { month: "Oct", rpu: 0.42 },
      { month: "Nov", rpu: 0.44 },
      { month: "Dec", rpu: 0.46 },
      { month: "Jan", rpu: 0.48 },
      { month: "Feb", rpu: 0.50 },
    ],
    revenueHistory: [
      { month: "Sep", revenue: 3100 },
      { month: "Oct", revenue: 3400 },
      { month: "Nov", revenue: 3550 },
      { month: "Dec", revenue: 3700 },
      { month: "Jan", revenue: 3900 },
      { month: "Feb", revenue: 4200 },
    ],
  },
  {
    id: "wordsprint",
    name: "WordSprint",
    category: "Word Game",
    platform: "iOS & Android",
    icon: "🔤",
    color: "#f59e0b",
    monthlyRevenue: 2800,
    previousMonthRevenue: 2950,
    monthlyInstalls: 8500,
    dau: 4200,
    mau: 18000,
    payingUsers: 280,
    payingUserRate: 1.6,
    revenuePerUser: 0.16,
    conversionRate: 1.6,
    adMonetizationShare: 72,
    subscriptionShare: 28,
    retentionD1: 38,
    retentionD7: 22,
    retentionD30: 11,
    growthTrend: "down",
    growthPercent: -5.1,
    topIssue: "High installs but weak revenue per user ($0.16 vs $0.35 category avg)",
    topOpportunity: "Ad yield optimization could improve RPU by 40-60%",
    benchmarkGap: "RPU $0.16 vs $0.35 benchmark (-54%)",
    healthScore: 52,
    agentStatus: "action-needed",
    recommendations: [
      {
        id: "ws-1",
        recommendation: "Increase rewarded video frequency from 1/3 games to 1/2 games",
        why: "Current ad monetization ($0.12/user from ads) is 40% below category norm. Rewarded video has highest eCPM and user acceptance. Adding bonus coins incentive reduces opt-out.",
        impactArea: "Ad revenue → RPU",
        priority: "high",
      },
      {
        id: "ws-2",
        recommendation: "Introduce premium word pack IAP at $2.99",
        why: "Only 28% of revenue from subscriptions/IAP. Word games with IAP content packs see 3-5x higher paying user rates. Low-friction monetization for engaged players.",
        impactArea: "IAP revenue → Monetization mix",
        priority: "high",
      },
      {
        id: "ws-3",
        recommendation: "Fix D7 retention drop with daily challenge feature",
        why: "D7 retention at 22% vs 30% benchmark. Daily challenges are the #1 retention driver in puzzle/word games. Can also serve as ad monetization surface.",
        impactArea: "Retention → DAU → Revenue",
        priority: "medium",
      },
    ],
    taskHistory: [
      { id: "wst-1", task: "Mapped ad touchpoints across game flow", date: "Mar 9", status: "completed", outcome: "Found only 2 ad placements vs 4-5 in top-performing games" },
      { id: "wst-2", task: "Analyzed revenue per session trends", date: "Mar 7", status: "completed", outcome: "Revenue/session declining 3% MoM — ad fatigue signal" },
      { id: "wst-3", task: "Review rewarded video placement and frequency", date: "Mar 12", status: "in-progress" },
      { id: "wst-4", task: "Scope premium word pack IAP design", date: "Mar 15", status: "suggested" },
      { id: "wst-5", task: "Evaluate daily challenge feature for retention", date: "Mar 17", status: "suggested" },
    ],
    rpuHistory: [
      { month: "Sep", rpu: 0.20 },
      { month: "Oct", rpu: 0.19 },
      { month: "Nov", rpu: 0.18 },
      { month: "Dec", rpu: 0.17 },
      { month: "Jan", rpu: 0.17 },
      { month: "Feb", rpu: 0.16 },
    ],
    revenueHistory: [
      { month: "Sep", revenue: 3200 },
      { month: "Oct", revenue: 3100 },
      { month: "Nov", revenue: 3050 },
      { month: "Dec", revenue: 2950 },
      { month: "Jan", revenue: 2950 },
      { month: "Feb", revenue: 2800 },
    ],
  },
  {
    id: "snapnote",
    name: "SnapNote",
    category: "Utility",
    platform: "Cross-platform",
    icon: "📝",
    color: "#10b981",
    monthlyRevenue: 1650,
    previousMonthRevenue: 1620,
    monthlyInstalls: 2100,
    dau: 980,
    mau: 5500,
    payingUsers: 275,
    payingUserRate: 5.0,
    revenuePerUser: 0.30,
    conversionRate: 5.0,
    adMonetizationShare: 10,
    subscriptionShare: 90,
    retentionD1: 52,
    retentionD7: 35,
    retentionD30: 24,
    growthTrend: "stable",
    growthPercent: 1.9,
    topIssue: "Growth is stable but slowing — install volume plateauing",
    topOpportunity: "Room for pricing tier optimization and retention loop improvements",
    benchmarkGap: "RPU $0.30 vs $0.38 benchmark (-21%)",
    healthScore: 71,
    agentStatus: "monitoring",
    recommendations: [
      {
        id: "sn-1",
        recommendation: "A/B test pricing page with annual plan as default selection",
        why: "90% subscription model but most users on monthly. Annual plans at 17% discount improve LTV 35%+ and reduce monthly churn. Best retention in portfolio makes this low-risk.",
        impactArea: "LTV → MRR stability",
        priority: "medium",
      },
      {
        id: "sn-2",
        recommendation: "Launch referral program targeting power users",
        why: "Install volume plateauing at 2.1K/mo. D30 retention of 24% (best in portfolio) means highly satisfied users. Referral programs in utility apps convert at 12-18%.",
        impactArea: "Growth → Installs → MRR",
        priority: "medium",
      },
      {
        id: "sn-3",
        recommendation: "Add web-to-mobile deep link conversion flow",
        why: "Cross-platform app but web users may not convert to mobile. Deep link flows capture 20-30% more cross-platform users.",
        impactArea: "Cross-platform conversion → MAU",
        priority: "low",
      },
    ],
    taskHistory: [
      { id: "snt-1", task: "Benchmarked pricing against utility category", date: "Mar 10", status: "completed", outcome: "Current $4.99/mo is 12% below category median" },
      { id: "snt-2", task: "Analyzed retention cohorts for pricing signal", date: "Mar 8", status: "completed", outcome: "D30 users have 3.2x LTV — strong annual plan candidates" },
      { id: "snt-3", task: "Audit pricing page conversion", date: "Mar 13", status: "in-progress" },
      { id: "snt-4", task: "Design referral program mechanics", date: "Mar 16", status: "suggested" },
    ],
    rpuHistory: [
      { month: "Sep", rpu: 0.27 },
      { month: "Oct", rpu: 0.27 },
      { month: "Nov", rpu: 0.28 },
      { month: "Dec", rpu: 0.29 },
      { month: "Jan", rpu: 0.29 },
      { month: "Feb", rpu: 0.30 },
    ],
    revenueHistory: [
      { month: "Sep", revenue: 1500 },
      { month: "Oct", revenue: 1520 },
      { month: "Nov", revenue: 1560 },
      { month: "Dec", revenue: 1580 },
      { month: "Jan", revenue: 1620 },
      { month: "Feb", revenue: 1650 },
    ],
  },
];

export const portfolioRevenueHistory = [
  { month: "Sep", FocusFlow: 3100, WordSprint: 3200, SnapNote: 1500, total: 7800 },
  { month: "Oct", FocusFlow: 3400, WordSprint: 3100, SnapNote: 1520, total: 8020 },
  { month: "Nov", FocusFlow: 3550, WordSprint: 3050, SnapNote: 1560, total: 8160 },
  { month: "Dec", FocusFlow: 3700, WordSprint: 2950, SnapNote: 1580, total: 8230 },
  { month: "Jan", FocusFlow: 3900, WordSprint: 2950, SnapNote: 1620, total: 8470 },
  { month: "Feb", FocusFlow: 4200, WordSprint: 2800, SnapNote: 1650, total: 8650 },
];

export const portfolioSparklines = {
  mrr: [7800, 8020, 8160, 8230, 8470, 8650],
  avgRpu: [0.24, 0.25, 0.25, 0.26, 0.27, 0.27],
  payingUsers: [880, 910, 935, 950, 965, 975],
  healthScore: [64, 65, 66, 66, 67, 67],
};
