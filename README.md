# Keyclip — AI Operating Platform for Indie App Developers

Keyclip is the operating brain for small app studios. It connects to fragmented tools, normalizes app data, analyzes portfolio performance, and tells the developer what to do next.

This is a local-first prototype demonstrating the core product vision: **portfolio intelligence + operator assistant**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The default preview uses webpack mode for stability with this prototype's Tailwind setup.

## What This Prototype Demonstrates

### Core Operating Workflow

```
Portfolio State → AI Diagnosis → Prioritization → Suggested Actions → Operator Review
```

This workflow is visible across every screen. Keyclip is not a dashboard — it is an operating layer that tells the developer what to do next.

### Pages

#### 1. Landing Page (`/`)
Product positioning for indie developers managing multiple apps. Includes problem statement, operating workflow visualization, and feature overview.

#### 2. Portfolio Dashboard (`/dashboard`)
The main operating screen with left sidebar navigation.

- **KPI Cards** — Total MRR ($8,650), Avg RPU ($0.27), Paying User Rate (3.1%), Portfolio Health (67/100)
- **Portfolio Performance Agent** — AI-generated risks, opportunities, and weekly priorities (tabbed view, placed above charts for prominence)
- **Advisory Mode** — Toggle to view AI-suggested operating tasks for the week
- **Revenue Trend Chart** — Stacked area chart across 3 apps over 6 months
- **RPU Comparison Chart** — Bar chart comparing RPU against $0.35 benchmark
- **App Table** — Clickable rows with MRR, RPU, trend, agent status, and health badges
- **Keyclip Operator** — Fixed right-side chat panel with 5 preset questions and rule-based responses

#### 3. App Detail Pages (`/dashboard/[appId]`)
Per-app operating view with:

- Key metrics (MRR, RPU, MAU, health score)
- **"What Keyclip Recommends Next"** — 2-3 specific actions with why-it-matters, expected impact, and priority level
- Current top issue and top opportunity
- Monetization mix (subscription vs ads) and retention snapshot (D1/D7/D30)
- RPU trend chart (6-month trajectory)
- Task history with completed, in-progress, and suggested tasks

#### 4. Connect Data Sources (`/connect`)
Mock integration cards for Firebase, RevenueCat, App Store Connect, Google Play, and Google Ads. Clicking "Connect" simulates syncing → connected state changes.

#### 5. Keyclip Operator (right panel)
Portfolio-aware operating assistant. Preset questions:
- Which app should I focus on this week?
- Where is revenue leaking?
- What should I test next?
- Which app has the best upside?
- What are the top portfolio risks?

Responses are data-driven, direct, and recommendation-focused — not generic AI.

## Mock Portfolio

| App | Category | Platform | MRR | RPU | Health | Agent |
|-----|----------|----------|-----|-----|--------|-------|
| FocusFlow | Productivity | iOS & Android | $4,200 | $0.50 | 78/100 | Optimizing |
| WordSprint | Word Game | iOS & Android | $2,800 | $0.16 | 52/100 | Action Needed |
| SnapNote | Utility | Cross-platform | $1,650 | $0.30 | 71/100 | Monitoring |

## What Is Mocked

- All app data (revenue, installs, retention, monetization mix)
- Portfolio health scoring and recommendation logic
- Agent findings (risks, opportunities, priorities)
- Operator chat responses (rule-based, not LLM)
- Integration connection states
- Task history and suggested actions

## What Would Be Next

1. **Real integrations** — Connect Firebase, RevenueCat, App Store Connect APIs
2. **LLM-powered operator** — Replace rule-based chat with context-aware LLM (system prompt + portfolio data)
3. **Persistent data** — Database for app metrics, task history, user preferences
4. **Authentication** — Multi-user support for teams
5. **Deeper modules** — Marketing intelligence, release workflow, A/B test management
6. **Action execution** — Move from advisory-only to optional assisted execution

## Tech Stack

- **Next.js 16** with TypeScript and App Router
- **Tailwind CSS v4** for styling
- **shadcn/ui** for polished component primitives
- **Recharts** for data visualization
- **Lucide React** for icons

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── dashboard/
│   │   ├── page.tsx                # Portfolio dashboard
│   │   └── [appId]/page.tsx        # App detail pages
│   └── connect/page.tsx            # Data sources
├── components/
│   ├── ui/                         # shadcn/ui primitives
│   ├── layout/
│   │   ├── sidebar.tsx             # Left sidebar navigation
│   │   └── dashboard-layout.tsx    # Sidebar + content + chat layout
│   ├── dashboard/
│   │   ├── kpi-cards.tsx           # Portfolio KPI cards
│   │   ├── revenue-chart.tsx       # Revenue trend chart
│   │   ├── rpu-chart.tsx           # RPU comparison chart
│   │   ├── app-table.tsx           # Clickable app overview table
│   │   ├── agent-widget.tsx        # Portfolio Performance Agent
│   │   └── autonomous-mode.tsx     # Advisory mode toggle
│   └── chat/
│       └── operator-chat.tsx       # Keyclip Operator chat panel
├── data/
│   ├── mock-apps.ts                # App data, recommendations, task history
│   └── mock-integrations.ts        # Integration configs
└── lib/
    ├── scoring.ts                  # Health scores, findings, priorities
    ├── chat-engine.ts              # Rule-based operator responses
    └── utils.ts                    # Utilities
```

## Design Decisions

- **Recommendations above charts** — The agent brief and priorities are placed above data visualizations to emphasize that Keyclip tells you what to do, not just what happened
- **Left sidebar navigation** — Professional operating system feel with persistent app list and agent status indicators
- **Fixed operator panel** — Always accessible, portfolio-aware assistant that doesn't require context switching
- **Advisory only** — No fake automation. Every suggested action is a recommendation for the operator to review and decide on
- **Revenue per user focus** — RPU is the primary decision metric throughout the product, with benchmark comparisons on every screen
