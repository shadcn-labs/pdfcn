import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type {
  ChartLayout,
  GraphDataPoint,
  GraphSeries,
  GraphWidthOptions,
} from "./graph.types";

/** Standard A4 page width in PDF points. */
export const A4_WIDTH = 595;

/**
 * Pre-calculated safe graph widths for common scenarios.
 * These values work with all built-in themes on A4 pages.
 */
export const GRAPH_SAFE_WIDTHS = {
  /** Safe width for graph directly in page content (no extra containers) */
  default: 420,
  /** Safe width for graph inside a Section with md padding */
  inSection: 400,
  /** Safe width for graph inside a Section + bordered wrapper (like graphShell) */
  inSectionWithWrapper: 380,
} as const;

/**
 * Calculate the safe graph width based on theme page margins and container context.
 *
 * This utility ensures graphs don't overflow their container by accounting for:
 * - Page margins (from theme)
 * - Container padding (e.g., Section component)
 * - Wrapper padding (e.g., a bordered graphShell View)
 *
 * @example
 * ```tsx
 * const width = getGraphWidth(theme);
 * // For a graph inside a Section with padding="md" (12pt) and a graphShell (12pt):
 * const width = getGraphWidth(theme, { containerPadding: 12, wrapperPadding: 12 });
 * ```
 */
export const getGraphWidth = (
  theme: PdfcnTheme,
  options: GraphWidthOptions = {}
): number => {
  const {
    containerPadding = 0,
    wrapperPadding = 0,
    pageWidth = A4_WIDTH,
  } = options;
  const { marginLeft, marginRight } = theme.spacing.page;
  const availableWidth =
    pageWidth -
    marginLeft -
    marginRight -
    containerPadding * 2 -
    wrapperPadding * 2;
  return Math.max(Math.floor(availableWidth), 100);
};

export const CHART_MARGINS = {
  axisBottom: 24,
  axisLeft: 40,
  pieBottom: 10,
  pieLeft: 10,
  right: 10,
  top: 10,
} as const;

/** Normalize to always work with GraphSeries[]. */
export const normalizeData = (
  data: GraphDataPoint[] | GraphSeries[]
): GraphSeries[] => {
  if (data.length === 0) {
    return [];
  }
  if ("label" in data[0] && "value" in data[0]) {
    return [{ data: data as GraphDataPoint[], name: "Series 1" }];
  }
  return data as GraphSeries[];
};

/** Compute nice Y-axis ticks for a given value range. */
export const computeYTicks = (
  min: number,
  max: number,
  count: number
): number[] => {
  if (min === max) {
    return [0, max || 1];
  }
  const step = (max - min) / (count - 1);
  return Array.from({ length: count }, (_, i) => {
    const v = min + i * step;
    return Math.round(v * 100) / 100;
  });
};

/**
 * Map values onto the x-axis of a horizontal bar chart. Zero is always inside
 * the range, so negative bars can extend left of it.
 */
export const horizontalScale = (
  series: GraphSeries[],
  startX: number,
  plotW: number
): ((v: number) => number) => {
  const allValues = series.flatMap((s) => s.data.map((d) => d.value));
  const min = Math.min(...allValues, 0);
  const max = Math.max(...allValues, 1);
  return (v) => startX + ((v - min) / (max - min)) * plotW;
};

/** Format a number for display on axis labels. */
export const fmtNum = (v: number): string => {
  if (Math.abs(v) >= 1_000_000) {
    return `${(v / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(v) >= 1000) {
    return `${(v / 1000).toFixed(1)}K`;
  }
  if (!Number.isInteger(v)) {
    return v.toFixed(1);
  }
  return String(v);
};

/** Truncate a label to at most maxLen characters. */
export const truncate = (s: string, maxLen: number): string =>
  s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;

/** Polar to Cartesian coordinate conversion for pie/donut arcs. */
export const polarToCartesian = (
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
};

/** Build an SVG arc path for a pie/donut slice. */
export const arcPath = (
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  innerR = 0
): string => {
  const safeEnd = Math.min(endAngle, startAngle + 359.999);
  const large = safeEnd - startAngle > 180 ? 1 : 0;
  const s = polarToCartesian(cx, cy, r, safeEnd);
  const e = polarToCartesian(cx, cy, r, startAngle);
  if (innerR === 0) {
    return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y} Z`;
  }
  const si = polarToCartesian(cx, cy, innerR, safeEnd);
  const ei = polarToCartesian(cx, cy, innerR, startAngle);
  return [
    `M ${s.x} ${s.y}`,
    `A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y}`,
    `L ${ei.x} ${ei.y}`,
    `A ${innerR} ${innerR} 0 ${large} 1 ${si.x} ${si.y}`,
    "Z",
  ].join(" ");
};

/** Compute smooth bezier control points (Catmull-Rom → cubic bezier). */
export const smoothPath = (
  points: { x: number; y: number }[],
  tension = 0.4
): string => {
  if (points.length < 2) {
    return "";
  }
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  const parts: string[] = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;
    parts.push(`C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`);
  }
  return parts.join(" ");
};

/** Get the default chart color palette from the theme. */
export const getDefaultPalette = (t: PdfcnTheme): string[] => [
  t.colors.primary,
  t.colors.info ?? "#3B82F6",
  t.colors.success ?? "#22C55E",
  t.colors.warning ?? "#F59E0B",
  t.colors.destructive ?? "#EF4444",
  "#8B5CF6",
  "#F97316",
  "#14B8A6",
];

/** Derive ChartLayout from series data, SVG dimensions, and variant. */
export const buildLayout = (
  series: GraphSeries[],
  width: number,
  height: number,
  isPieOrDonut: boolean,
  yTickCount: number
): ChartLayout => {
  const mL = isPieOrDonut ? CHART_MARGINS.pieLeft : CHART_MARGINS.axisLeft;
  const mB = isPieOrDonut ? CHART_MARGINS.pieBottom : CHART_MARGINS.axisBottom;
  const chartX = mL;
  const chartY = CHART_MARGINS.top;
  const chartW = width - mL - CHART_MARGINS.right;
  const chartH = height - CHART_MARGINS.top - mB;
  const allValues = series.flatMap((s) => s.data.map((d) => d.value));
  const rawMin = Math.min(...allValues, 0);
  const rawMax = Math.max(...allValues, 1);
  const yMin = Math.min(0, rawMin);
  const yMax = rawMax + (rawMax - yMin) * 0.08;
  return {
    chartH,
    chartW,
    chartX,
    chartY,
    svgH: height,
    svgW: width,
    xLabels: series[0]?.data.map((d) => d.label) ?? [],
    yMax,
    yMin,
    yTicks: computeYTicks(yMin, yMax, yTickCount),
  };
};
