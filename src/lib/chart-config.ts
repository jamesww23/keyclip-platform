export const CHART_TOOLTIP_STYLE = {
  backgroundColor: "#18181b",
  border: "none",
  borderRadius: "8px",
  fontSize: "13px",
  color: "#fff",
} as const;

export const CHART_LABEL_STYLE = { color: "#a1a1aa" } as const;

export const CHART_GRID_STROKE = "#f4f4f5";

export const CHART_AXIS_STYLE = {
  tick: { fontSize: 12, fill: "#a1a1aa" },
  axisLine: { stroke: "#e4e4e7" },
  tickLine: false as const,
};

export const APP_COLORS = {
  focusflow: "#6366f1",
  wordsprint: "#f59e0b",
  snapnote: "#10b981",
} as const;
