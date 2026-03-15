import { mockApps } from "@/data/mock-apps";
import { getPortfolioMetrics, getAgentFindings, getWeeklyPriorities } from "@/lib/scoring";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export const presetQuestions = [
  "Which app should I focus on this week?",
  "Where is revenue leaking?",
  "What should I test next?",
  "Which app has the best upside?",
  "What are the top portfolio risks?",
];

/**
 * Rule-based response engine.
 * Structured for future LLM replacement:
 * - Replace this function with an API call to any LLM
 * - Pass portfolio context (metrics, findings, apps) as system prompt
 * - Pass user question as user message
 */
export function generateResponse(question: string): string {
  const metrics = getPortfolioMetrics();
  const findings = getAgentFindings();
  const priorities = getWeeklyPriorities();
  const apps = mockApps;

  const q = question.toLowerCase();

  // Focus this week
  if (q.includes("focus") && q.includes("week")) {
    const topPriority = priorities[0];
    const focusApp = apps.find((a) => a.name === topPriority.app);
    return `**Focus on ${topPriority.app} this week.**

${topPriority.app} has the highest monetization upside in your portfolio right now. Here's why:

- RPU is $${focusApp?.revenuePerUser} but category benchmark suggests $0.65+ is achievable
- Strong retention (D30: ${focusApp?.retentionD30}%) means users are engaged — they're just not converting
- A paywall placement test could lift MRR by 25-30%

**Recommended action:** ${topPriority.action}

Secondary priority: WordSprint ad monetization review. It has your largest user base (${apps[1].mau.toLocaleString()} MAU) but lowest RPU ($${apps[1].revenuePerUser}).`;
  }

  // Revenue leaking
  if (q.includes("revenue") && q.includes("leak")) {
    const wordSprint = apps.find((a) => a.id === "wordsprint")!;
    return `**Revenue is leaking in two places:**

**1. WordSprint — RPU gap ($0.16 vs $0.35 benchmark)**
This is your biggest leak. With ${wordSprint.mau.toLocaleString()} MAU, the gap between your RPU and category average represents ~$3,400/mo in unrealized revenue. The ad monetization mix (72% ads) suggests poor ad yield or missing premium placements.

**2. FocusFlow — Conversion underperformance**
Conversion rate is ${apps[0].conversionRate}% against a ${apps[0].category} benchmark of ~7%. With ${apps[0].dau.toLocaleString()} DAU, even a 1% conversion lift = ~$420/mo additional MRR.

**SnapNote** is actually performing well on monetization efficiency — no immediate leaks there, but growth is plateauing.

**Net portfolio leak estimate: ~$4,200/mo in recoverable revenue.**`;
  }

  // What to test next
  if (q.includes("test") && q.includes("next")) {
    return `**Three tests to run, prioritized by expected impact:**

**1. FocusFlow — Paywall placement test** (HIGH impact)
Move trial prompt from onboarding to session 3. Users who reach session 3 have 2.4x higher conversion probability. Expected lift: 20-30% more trial starts.

**2. WordSprint — Rewarded video frequency test** (HIGH impact)
Current: 1 rewarded video per 3 games. Test: 1 per 2 games with a bonus coins incentive. Expected lift: 40%+ ad revenue per session.

**3. SnapNote — Annual pricing emphasis** (MEDIUM impact)
A/B test pricing page with annual plan as default selection vs monthly. Annual plans improve LTV and reduce churn. Expected lift: 15-20% in average revenue per subscriber.

Start with FocusFlow — it has the cleanest test setup and highest confidence interval.`;
  }

  // Best upside
  if (q.includes("upside") || (q.includes("best") && !q.includes("risk"))) {
    return `**FocusFlow has the best upside right now.**

Here's the portfolio upside ranking:

**#1 FocusFlow** — Monetization headroom
- Current RPU: $0.50 → Achievable: $0.65+
- Revenue growth: +7.7% MoM and accelerating
- Subscription-heavy model (85%) with strong retention = compounding LTV
- Estimated upside: +$1,200-1,800/mo with paywall optimization

**#2 WordSprint** — Volume leverage
- Largest user base (18K MAU) but worst monetization
- RPU gap: $0.16 vs $0.35 benchmark
- Pure ad optimization could unlock +$2,000-3,400/mo
- Higher ceiling but harder to execute

**#3 SnapNote** — Steady compounder
- Best retention in portfolio (D30: 24%)
- Pricing optimization could lift RPU from $0.30 to $0.40+
- Lower absolute upside but most predictable

**Portfolio total addressable upside: ~$4,200-6,000/mo in MRR.**`;
  }

  // Portfolio risks
  if (q.includes("risk")) {
    const risks = findings.filter((f) => f.type === "risk");
    return `**Top 3 portfolio risks, ranked by severity:**

**1. WordSprint monetization decline** (HIGH)
${risks[0].message}
This is your biggest risk because WordSprint has your largest user base but worst monetization. If the decline continues, you lose ~$150/mo every month.

**2. FocusFlow benchmark gap** (MEDIUM)
${risks[1].message}
Not urgent — FocusFlow is growing. But leaving 23% RPU on the table limits your best app's potential.

**3. SnapNote growth stall** (LOW)
${risks[2].message}
Not a crisis yet, but if installs plateau while churn stays constant, MRR will flatten within 2-3 months.

**Portfolio risk score: Medium.** The biggest risk is inaction on WordSprint monetization. Everything else is manageable with the recommended tests.`;
  }

  // Health / status / overview
  if (q.includes("health") || q.includes("status") || q.includes("overview")) {
    return `**Portfolio Health: ${metrics.healthScore}/100**

Your portfolio is generating $${metrics.totalMRR.toLocaleString()} MRR across ${apps.length} apps with ${metrics.totalMAU.toLocaleString()} total MAU.

**App Status:**
- FocusFlow: Growing (+7.7%) — strongest trajectory, agent optimizing
- WordSprint: Declining (-5.1%) — action needed on monetization
- SnapNote: Stable (+1.9%) — monitoring, reliable performer

**Key metric:** Average RPU is $${metrics.avgRevenuePerUser} across the portfolio. This is below the $0.35 indie app benchmark, primarily dragged down by WordSprint.

**Paying user rate:** ${metrics.payingUserRate}% — room to improve through better conversion funnels.`;
  }

  // App-specific questions
  for (const app of apps) {
    if (q.includes(app.name.toLowerCase()) || q.includes(app.id)) {
      return `**${app.name} Summary:**

- MRR: $${app.monthlyRevenue.toLocaleString()} (${app.growthPercent > 0 ? "+" : ""}${app.growthPercent}% MoM)
- RPU: $${app.revenuePerUser} | Benchmark gap: ${app.benchmarkGap}
- Health: ${app.healthScore}/100 | Agent: ${app.agentStatus}
- Retention: D1 ${app.retentionD1}% → D7 ${app.retentionD7}% → D30 ${app.retentionD30}%

**Top issue:** ${app.topIssue}
**Top opportunity:** ${app.topOpportunity}

**Next recommended action:** ${app.recommendations[0].recommendation}
Why: ${app.recommendations[0].why}`;
    }
  }

  // Default response
  return `Here's what I see across your portfolio:

**Portfolio snapshot:** $${metrics.totalMRR.toLocaleString()} MRR | ${metrics.totalMAU.toLocaleString()} MAU | ${metrics.payingUserRate}% paying rate | Health: ${metrics.healthScore}/100

**Top priority:** ${priorities[0].action} (${priorities[0].app})

**Biggest risk:** ${findings.find((f) => f.type === "risk" && f.severity === "high")?.message}

**Biggest opportunity:** ${findings.find((f) => f.type === "opportunity" && f.severity === "high")?.message}

Ask me something specific like "Where is revenue leaking?" or "What are the top portfolio risks?" and I'll dig deeper.`;
}
