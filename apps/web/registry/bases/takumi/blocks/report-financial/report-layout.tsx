import type { CSSProperties } from "react";

import { Badge } from "@/registry/bases/takumi/components/badge/badge";
import { DataTable } from "@/registry/bases/takumi/components/data-table/data-table";
import { PdfGraph } from "@/registry/bases/takumi/components/graph/graph";
import { KeyValue } from "@/registry/bases/takumi/components/key-value/key-value";
import { PdfList } from "@/registry/bases/takumi/components/list/list";
import { PageFooter } from "@/registry/bases/takumi/components/page-footer/page-footer";
import { PageHeader } from "@/registry/bases/takumi/components/page-header/page-header";
import { PageNumber } from "@/registry/bases/takumi/components/page-number/page-number";
import { Section } from "@/registry/bases/takumi/components/section/section";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { BaseReportData } from "./report.types";

export interface ReportTemplateProps {
  theme?: PdfcnTheme;
  data?: BaseReportData;
}

type ReportGraphVariant =
  | "bar"
  | "horizontal-bar"
  | "line"
  | "area"
  | "pie"
  | "donut";

interface ReportLayoutProps {
  data: BaseReportData;
  titlePrefix: string;
  statusLabel: string;
  statusTone: "success" | "warning" | "destructive" | "info";
  graphVariant: ReportGraphVariant;
  graphTitle: string;
  graphSubtitle: string;
  graphLegend?: "bottom" | "right" | "none";
  graphShowValues?: boolean;
  graphColors?: string[];
  graphData?: { label: string; value: number }[];
}

const toneColor = (
  theme: PdfcnTheme,
  tone: "success" | "warning" | "destructive" | "info"
) => {
  if (tone === "success") {
    return theme.colors.success;
  }
  if (tone === "warning") {
    return theme.colors.warning;
  }
  if (tone === "destructive") {
    return theme.colors.destructive;
  }
  return theme.colors.info;
};

export const ReportLayout = ({
  data,
  titlePrefix,
  statusLabel,
  statusTone,
  graphVariant,
  graphTitle,
  graphSubtitle,
  graphLegend = "none",
  graphShowValues = false,
  graphColors,
  graphData,
}: ReportLayoutProps) => {
  const theme = usePdfcnTheme();
  const accent = toneColor(theme, statusTone);
  const deliveryOffset: Record<ReportGraphVariant, number> = {
    area: 0,
    bar: 31,
    donut: 65,
    "horizontal-bar": -2,
    line: -31,
    pie: 0,
  };
  const graphHeight: Record<ReportGraphVariant, number> = {
    area: 191,
    bar: 184,
    donut: 193,
    "horizontal-bar": 163,
    line: 195,
    pie: 191,
  };
  const graphOffset: Record<ReportGraphVariant, number> = {
    area: 0,
    bar: 0,
    donut: 0,
    "horizontal-bar": 0,
    line: 0,
    pie: 0,
  };
  const styles = {
    col: {
      flex: 1,
    },
    graphShell: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: "1pt",
      padding: "12pt",
    },
    metricCard: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderRadius: `${theme.primitives.borderRadius.md}pt`,
      borderStyle: "solid",
      borderWidth: "1pt",
      padding: "8pt",
      width: "48.6%",
    },
    metricLabel: {
      color: theme.colors.mutedForeground,
      fontSize: "8pt",
      letterSpacing: "0.5pt",
      marginBottom: "2pt",
      textTransform: "uppercase",
    },
    metricTrend: {
      color: theme.colors.mutedForeground,
      fontSize: "9pt",
    },
    metricValue: {
      color: theme.colors.foreground,
      fontSize: "14pt",
      fontWeight: theme.primitives.fontWeights.bold,
      marginBottom: "2pt",
    },
    metricsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "8pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      paddingLeft: `${theme.spacing.page.marginLeft}pt`,
      paddingRight: `${theme.spacing.page.marginRight}pt`,
      paddingTop: `${theme.spacing.page.marginTop}pt`,
      position: "relative",
    },
    pageBreak: {
      breakAfter: "page",
    },
    toolbar: {
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: "8pt",
    },
    twoColumn: {
      alignItems: "flex-start",
      flexDirection: "row",
      gap: "10pt",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.page,
          ...styles.pageBreak,
        }}
      >
        <PageHeader
          variant="two-column"
          title={data.title}
          subtitle={`${titlePrefix} · ${data.subtitle}`}
          rightText={data.period}
          rightSubText={`Generated ${data.generatedAt}`}
          marginBottom={14}
        />

        <div style={{ display: "flex", ...styles.toolbar }}>
          <Badge label={statusLabel} variant={statusTone} size="sm" />
          <Text variant="xs" color="mutedForeground" noMargin>
            Author: {data.author}
          </Text>
        </div>

        <Section variant="card" padding="md" noWrap>
          <Text variant="sm" transform="uppercase" color="mutedForeground">
            Executive Summary
          </Text>
          <div style={{ display: "flex", ...styles.metricsGrid }}>
            {data.summary.map((metric) => (
              <div
                key={metric.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  ...styles.metricCard,
                  borderLeftColor: metric.tone
                    ? toneColor(theme, metric.tone)
                    : accent,
                  borderLeftWidth: "3pt",
                }}
              >
                <Text style={styles.metricLabel} noMargin>
                  {metric.label}
                </Text>
                <Text style={styles.metricValue} noMargin>
                  {metric.value}
                </Text>
                {metric.trend ? (
                  <Badge
                    label={metric.trend}
                    size="sm"
                    variant={metric.tone ?? "info"}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </Section>

        <PageFooter
          variant="three-column"
          leftText="Confidential — Internal Use"
          centerText="Generated with pdfcn"
          rightText={<PageNumber size="xs" />}
          sticky
          pagePadding={theme.spacing.page.marginLeft}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.page,
          ...styles.pageBreak,
        }}
      >
        <Section
          padding="md"
          noWrap
          style={
            graphVariant === "horizontal-bar"
              ? { marginTop: "-6pt" }
              : undefined
          }
        >
          <Text variant="sm" transform="uppercase" color="mutedForeground">
            Performance Trend
          </Text>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.graphShell,
              marginTop: `${graphVariant === "horizontal-bar" ? 34 : 0}pt`,
              position: "relative",
              top: `${graphOffset[graphVariant]}pt`,
            }}
          >
            <PdfGraph
              variant={graphVariant}
              data={graphData ?? data.series}
              title={graphTitle}
              subtitle={graphSubtitle}
              yLabel={undefined}
              xLabel={undefined}
              showGrid={graphVariant !== "pie" && graphVariant !== "donut"}
              showValues={graphShowValues}
              smooth={graphVariant === "line" || graphVariant === "area"}
              legend={graphLegend}
              height={graphHeight[graphVariant]}
              colors={graphColors}
              fullWidth
              containerPadding={12}
              wrapperPadding={12}
              style={{ marginBottom: 0 }}
            />
          </div>
        </Section>

        <Section
          padding="md"
          style={{
            position: "relative",
            top: `${deliveryOffset[graphVariant]}pt`,
          }}
        >
          <Text variant="sm" transform="uppercase" color="mutedForeground">
            Delivery Table
          </Text>
          <DataTable
            variant="compact"
            size="compact"
            stripe
            columns={[
              { header: "Stream", key: "label" },
              { header: "Owner", key: "owner" },
              { align: "center", header: "Status", key: "status" },
              {
                align: "right",
                header: "Progress",
                key: "progress",
                render: (value) => `${String(value)}%`,
              },
              { align: "right", header: "Risk", key: "risk" },
            ]}
            data={data.rows}
            footer={{
              label: "Totals",
              owner: "-",
              progress: Math.round(
                data.rows.reduce((sum, row) => sum + row.progress, 0) /
                  Math.max(data.rows.length, 1)
              ),
              risk: "-",
              status: "-",
            }}
          />
        </Section>

        <PageFooter
          variant="three-column"
          leftText="Confidential — Internal Use"
          centerText="Generated with pdfcn"
          rightText={<PageNumber size="xs" />}
          sticky
          pagePadding={theme.spacing.page.marginLeft}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
        <Section padding="md" variant="card" noWrap>
          <Text variant="sm" transform="uppercase" color="mutedForeground">
            Highlights & Risks
          </Text>
          <div style={{ display: "flex", ...styles.twoColumn }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.col,
              }}
            >
              <PdfList
                variant="checklist"
                items={data.highlights.map((item) => ({
                  checked: true,
                  text: item,
                }))}
                gap="sm"
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.col,
              }}
            >
              <KeyValue
                size="sm"
                divided
                items={[
                  {
                    key: "Open Risks",
                    value: `${data.rows.filter((r) => r.risk !== "Low").length}`,
                  },
                  {
                    key: "On-Track Streams",
                    value: `${data.rows.filter((r) => r.status === "On Track").length}/${data.rows.length}`,
                  },
                  {
                    key: "Avg Progress",
                    value: `${Math.round(
                      data.rows.reduce((sum, row) => sum + row.progress, 0) /
                        Math.max(data.rows.length, 1)
                    )}%`,
                  },
                ]}
              />
            </div>
          </div>
        </Section>

        <PageFooter
          variant="three-column"
          leftText="Confidential — Internal Use"
          centerText="Generated with pdfcn"
          rightText={<PageNumber size="xs" />}
          sticky
          pagePadding={theme.spacing.page.marginLeft}
        />
      </div>
    </>
  );
};

export const ReportTemplateFrame = ({
  theme,
  data,
  titlePrefix,
  statusLabel,
  statusTone,
  graphVariant,
  graphTitle,
  graphSubtitle,
  graphLegend,
  graphShowValues,
  graphColors,
  graphData,
}: ReportTemplateProps & {
  titlePrefix: string;
  statusLabel: string;
  statusTone: "success" | "warning" | "destructive" | "info";
  graphVariant: ReportGraphVariant;
  graphTitle: string;
  graphSubtitle: string;
  graphLegend?: "bottom" | "right" | "none";
  graphShowValues?: boolean;
  graphColors?: string[];
  graphData?: { label: string; value: number }[];
}) => {
  if (!data) {
    return null;
  }

  return (
    <PdfcnThemeProvider theme={theme}>
      <ReportLayout
        data={data}
        titlePrefix={titlePrefix}
        statusLabel={statusLabel}
        statusTone={statusTone}
        graphVariant={graphVariant}
        graphTitle={graphTitle}
        graphSubtitle={graphSubtitle}
        graphLegend={graphLegend}
        graphShowValues={graphShowValues}
        graphColors={graphColors}
        graphData={graphData}
      />
    </PdfcnThemeProvider>
  );
};
