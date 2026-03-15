export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: "connected" | "syncing" | "available";
  category: "Analytics" | "Monetization" | "Distribution" | "Marketing";
  lastSync?: string;
  dataPoints?: string[];
}

export const mockIntegrations: Integration[] = [
  {
    id: "firebase",
    name: "Firebase",
    description: "Analytics, crash reports, and remote config",
    icon: "🔥",
    status: "connected",
    category: "Analytics",
    lastSync: "2 min ago",
    dataPoints: ["DAU/MAU", "Events", "Crash Reports", "Remote Config"],
  },
  {
    id: "revenuecat",
    name: "RevenueCat",
    description: "Subscription analytics and in-app purchase management",
    icon: "💰",
    status: "connected",
    category: "Monetization",
    lastSync: "5 min ago",
    dataPoints: ["MRR", "Subscribers", "Churn Rate", "Trial Conversions"],
  },
  {
    id: "appstore",
    name: "App Store Connect",
    description: "iOS app performance, ratings, and sales data",
    icon: "🍎",
    status: "syncing",
    category: "Distribution",
    lastSync: "Syncing...",
    dataPoints: ["Downloads", "Revenue", "Ratings", "App Analytics"],
  },
  {
    id: "googleplay",
    name: "Google Play Console",
    description: "Android app performance, reviews, and acquisition data",
    icon: "🤖",
    status: "available",
    category: "Distribution",
    dataPoints: ["Installs", "Revenue", "Ratings", "Acquisition"],
  },
  {
    id: "googleads",
    name: "Google Ads",
    description: "Ad campaign performance and user acquisition costs",
    icon: "📊",
    status: "available",
    category: "Marketing",
    dataPoints: ["CPA", "ROAS", "Impressions", "Conversions"],
  },
];
