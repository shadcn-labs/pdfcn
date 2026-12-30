import type { CSSProperties } from "react";

import { PdfGraph } from "@/registry/bases/takumi/components/graph/graph";
import { KeepTogether } from "@/registry/bases/takumi/components/keep-together/keep-together";
import { PageNumber } from "@/registry/bases/takumi/components/page-number/page-number";
import { Section } from "@/registry/bases/takumi/components/section/section";
import { PdfSignatureBlock } from "@/registry/bases/takumi/components/signature/signature";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { ProjectProposalProps } from "./project-proposal.types";

// Sample data — replace with your own props or data source
const sampleData: ProjectProposalProps = {
  accentColor: "#7c3aed",
  budget: [
    { label: "Research", value: 15 },
    { label: "Design", value: 30 },
    { label: "Engineering", value: 45 },
    { label: "Launch", value: 10 },
  ],
  client: "Greenleaf Markets",
  company: "Studio Kite",
  date: "September 2026",
  deliverables: [
    "Research with 20 shoppers across three stores",
    "Interactive prototype tested in-store",
    "iOS and Android apps with points and offers",
    "Launch plan and staff training",
  ],
  milestones: [
    { body: "Goals and scope agreed.", date: "Oct 2026", title: "Kick-off" },
    { body: "First customers onboarded.", date: "Dec 2026", title: "Beta" },
    { body: "Available to everyone.", date: "Jan 2027", title: "Launch" },
  ],
  nextSteps: [
    { done: true, text: "Review proposal" },
    { text: "Agree scope and budget" },
    { text: "Sign and schedule kick-off" },
  ],
  projectTitle: "A loyalty app your shoppers will open every week",
  stats: [
    { label: "Timeline", note: "Oct to Jan", value: "14 weeks" },
    { label: "Investment", note: "Fixed price", value: "$84k" },
    { label: "Team", note: "Design and build", value: "5 people" },
  ],
};

const ProjectProposalContent = ({ data }: { data: ProjectProposalProps }) => {
  const theme = usePdfcnTheme();

  const styles = {
    checkSquare: {
      alignItems: "center",
      borderColor: theme.colors.border,
      borderRadius: "3pt",
      borderStyle: "solid",
      borderWidth: "1.5pt",
      height: "16pt",
      justifyContent: "center",
      marginRight: "8pt",
      width: "16pt",
    },
    checkSquareChecked: {
      backgroundColor: theme.colors.success,
      borderColor: theme.colors.success,
    },
    chromeFooter: {
      bottom: "20pt",
      display: "flex",
      flexDirection: "column",
      gap: "2pt",
      left: "56pt",
      right: "56pt",
    },
    chromeHeader: {
      borderBottomColor: theme.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      display: "flex",
      flexDirection: "row",
      left: "56pt",
      paddingBottom: "6pt",
      right: "56pt",
      top: "20pt",
    },
    flexOne: {
      flex: 1,
    },
    footerRow: {
      display: "flex",
      flexDirection: "row",
    },
    legendRow: {
      alignItems: "center",
      display: "flex",
      flexDirection: "row",
      gap: "8pt",
      marginTop: "6pt",
    },
    legendSwatch: {
      borderRadius: "2pt",
      height: "10pt",
      width: "10pt",
    },
    listRow: {
      alignItems: "center",
      display: "flex",
      flexDirection: "row",
      marginBottom: "8pt",
    },
    milestoneRow: {
      marginBottom: "10pt",
    },
    numberBadge: {
      alignItems: "center",
      backgroundColor: theme.colors.primary,
      borderRadius: "10pt",
      height: "20pt",
      justifyContent: "center",
      marginRight: "8pt",
      width: "20pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: `${theme.spacing.page.marginTop}pt`,
      paddingBottom: `${theme.spacing.page.marginBottom}pt`,
      position: "relative",
    },
    pageBreak: {
      breakBefore: "page",
    },
    statRow: {
      display: "flex",
      flexDirection: "row",
      gap: "12pt",
      marginBottom: "4pt",
    },
    statTile: {
      borderColor: theme.colors.border,
      borderRadius: "8pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      flex: 1,
      padding: "12pt",
    },
  } satisfies Record<string, CSSProperties>;

  const accent = data.accentColor ?? theme.colors.primary;
  const budget = data.budget ?? [];
  const budgetTotal = budget.reduce((sum, slice) => sum + slice.value, 0);
  const budgetPalette = [
    accent,
    theme.colors.info ?? "#3B82F6",
    theme.colors.success ?? "#22C55E",
    theme.colors.warning ?? "#F59E0B",
  ];
  const hasIdentity = Boolean(data.company || data.client);
  const hasNextSteps = (data.nextSteps ?? []).length > 0;
  const hasSecondPage = [hasIdentity, budget.length > 0, hasNextSteps].some(
    Boolean
  );

  // List rows are rendered directly (instead of PdfList) so each section
  // heading can share a KeepTogether with its first row while numbering
  // stays continuous and the remaining rows still paginate naturally.
  // Marker visuals mirror the list component's numbered badge and checkbox.
  const renderDeliverableRow = (text: string, index: number) => (
    <div style={styles.listRow}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.numberBadge,
        }}
      >
        <Text
          variant="xs"
          weight="bold"
          noMargin
          style={{ color: theme.colors.primaryForeground }}
        >
          {`${index + 1}`}
        </Text>
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", ...styles.flexOne }}
      >
        <Text variant="sm" noMargin>
          {text}
        </Text>
      </div>
    </div>
  );

  const renderNextStepRow = (text: string, done: boolean) => (
    <div style={styles.listRow}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.checkSquare,
          ...(done ? styles.checkSquareChecked : {}),
        }}
      />
      <div
        style={{ display: "flex", flexDirection: "column", ...styles.flexOne }}
      >
        <Text variant="sm" noMargin>
          {text}
        </Text>
      </div>
    </div>
  );

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", ...styles.page }}>
        {/* Repeating chrome: fixed elements render on every page, so
            multi-page proposals keep the header and footer on
            continuation pages. */}
        <div style={{ ...styles.chromeHeader, position: "fixed" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.flexOne,
            }}
          >
            <Text
              variant="xs"
              weight="bold"
              transform="uppercase"
              color="mutedForeground"
              noMargin
            >
              {data.company}
            </Text>
          </div>
          <Text variant="xs" color="mutedForeground" noMargin>
            {data.projectTitle}
          </Text>
        </div>
        <div style={{ ...styles.chromeFooter, position: "fixed" }}>
          <div style={styles.footerRow}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.flexOne,
              }}
            >
              <Text
                variant="xs"
                weight="semibold"
                color="mutedForeground"
                noMargin
              >
                {data.company}
              </Text>
            </div>
            <Text variant="xs" color="mutedForeground" noMargin>
              {`${data.client} · ${data.date}`}
            </Text>
          </div>
          <PageNumber
            format="Page {page} of {total}"
            align="center"
            size="xs"
          />
        </div>
        <Section spacing="none">
          <Text
            variant="xs"
            weight="bold"
            transform="uppercase"
            color={accent}
            noMargin
          >
            {`Proposal for ${data.client}`}
          </Text>
          <Text variant="2xl" weight="bold" noMargin>
            {data.projectTitle}
          </Text>
          <Text variant="sm" color="mutedForeground" noMargin>
            {`Prepared by ${data.company}, ${data.date}`}
          </Text>
        </Section>
        {data.stats && data.stats.length > 0 && (
          <Section spacing="sm">
            <KeepTogether>
              <Text variant="lg" weight="bold" noMargin>
                At a glance
              </Text>
              <div style={styles.statRow}>
                {data.stats.map((stat) => (
                  <div
                    key={`${stat.label}-${stat.value}`}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      ...styles.statTile,
                    }}
                  >
                    <Text
                      variant="xs"
                      weight="semibold"
                      transform="uppercase"
                      color="mutedForeground"
                      noMargin
                    >
                      {stat.label}
                    </Text>
                    <Text variant="xl" weight="bold" color={accent} noMargin>
                      {stat.value}
                    </Text>
                    {stat.note && (
                      <Text variant="xs" color="mutedForeground" noMargin>
                        {stat.note}
                      </Text>
                    )}
                  </div>
                ))}
              </div>
            </KeepTogether>
          </Section>
        )}
        {data.deliverables && data.deliverables.length > 0 && (
          <Section spacing="sm">
            <KeepTogether>
              <Text variant="lg" weight="bold" noMargin>
                What we will deliver
              </Text>
              {renderDeliverableRow(data.deliverables[0], 0)}
            </KeepTogether>
            {data.deliverables.slice(1).map((deliverable, index) => (
              <div
                style={{ display: "flex", flexDirection: "column" }}
                key={`${deliverable}-${index}`}
              >
                {renderDeliverableRow(deliverable, index + 1)}
              </div>
            ))}
          </Section>
        )}
        {data.milestones && data.milestones.length > 0 && (
          <Section spacing="sm">
            <KeepTogether>
              <Text variant="lg" weight="bold" noMargin>
                Timeline
              </Text>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  ...styles.milestoneRow,
                }}
              >
                <Text
                  variant="xs"
                  weight="semibold"
                  transform="uppercase"
                  color={accent}
                  noMargin
                >
                  {data.milestones[0].date}
                </Text>
                <Text variant="sm" weight="semibold" noMargin>
                  {data.milestones[0].title}
                </Text>
                <Text variant="sm" color="mutedForeground" noMargin>
                  {data.milestones[0].body}
                </Text>
              </div>
            </KeepTogether>
            {data.milestones.slice(1).map((milestone) => (
              <KeepTogether key={`${milestone.date}-${milestone.title}`}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    ...styles.milestoneRow,
                  }}
                >
                  <Text
                    variant="xs"
                    weight="semibold"
                    transform="uppercase"
                    color={accent}
                    noMargin
                  >
                    {milestone.date}
                  </Text>
                  <Text variant="sm" weight="semibold" noMargin>
                    {milestone.title}
                  </Text>
                  <Text variant="sm" color="mutedForeground" noMargin>
                    {milestone.body}
                  </Text>
                </div>
              </KeepTogether>
            ))}
          </Section>
        )}
      </div>
      {hasSecondPage && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.page,
            ...styles.pageBreak,
          }}
        >
          {budget.length > 0 && (
            <Section spacing="sm">
              <KeepTogether>
                <Text variant="lg" weight="bold" noMargin>
                  Budget
                </Text>
                <PdfGraph
                  variant="donut"
                  data={budget.map((slice) => ({
                    label: slice.label,
                    value: slice.value,
                  }))}
                  legend="none"
                  centerLabel={`${budgetTotal}`}
                  colors={budgetPalette}
                  height={170}
                />
              </KeepTogether>
              {budget.map((slice, index) => {
                const color = budgetPalette[index % budgetPalette.length];
                const percent =
                  budgetTotal > 0 ? (slice.value / budgetTotal) * 100 : 0;
                return (
                  <div
                    key={`${slice.label}-${slice.value}`}
                    style={styles.legendRow}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        ...styles.legendSwatch,
                        backgroundColor: color,
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        ...styles.flexOne,
                      }}
                    >
                      <Text variant="sm" noMargin>
                        {slice.label}
                      </Text>
                    </div>
                    <Text variant="sm" color="mutedForeground" noMargin>
                      {`${slice.value}`}
                    </Text>
                    <Text variant="sm" weight="semibold" noMargin>
                      {`${percent.toFixed(1)}%`}
                    </Text>
                  </div>
                );
              })}
            </Section>
          )}
          {data.nextSteps && data.nextSteps.length > 0 && (
            <Section spacing="sm">
              <KeepTogether>
                <Text variant="lg" weight="bold" noMargin>
                  Next steps
                </Text>
                {renderNextStepRow(
                  data.nextSteps[0].text,
                  data.nextSteps[0].done ?? false
                )}
              </KeepTogether>
              {data.nextSteps.slice(1).map((step, index) => (
                <div
                  style={{ display: "flex", flexDirection: "column" }}
                  key={`${step.text}-${index}`}
                >
                  {renderNextStepRow(step.text, step.done ?? false)}
                </div>
              ))}
            </Section>
          )}
          {hasIdentity && (
            <Section spacing="sm">
              <KeepTogether>
                <Text variant="lg" weight="bold" noMargin>
                  Sign-off
                </Text>
                <PdfSignatureBlock
                  variant="double"
                  signers={[
                    {
                      date: data.date,
                      label: `For ${data.company}`,
                      name: data.company,
                      title: "Studio",
                    },
                    {
                      date: data.date,
                      label: `For ${data.client}`,
                      name: data.client,
                      title: "Client",
                    },
                  ]}
                />
              </KeepTogether>
            </Section>
          )}
        </div>
      )}
    </>
  );
};

const stripUndefined = <T extends object>(obj?: T): Partial<T> =>
  Object.fromEntries(
    Object.entries((obj ?? {}) as Record<string, unknown>).filter(
      ([, value]) => value !== undefined
    )
  ) as Partial<T>;

export const ProjectProposalDocument = ({
  theme,
  data,
  ...props
}: {
  theme?: PdfcnTheme;
  data?: ProjectProposalProps;
} & Partial<ProjectProposalProps>) => {
  const callerData = { ...stripUndefined(data), ...stripUndefined(props) };
  const hasCallerData = Object.keys(callerData).length > 0;
  // Sample data renders ONLY when the caller supplies nothing at all. When
  // caller data exists, the document is built purely from the caller: content
  // sections render only when the caller provided them (never backfilled from
  // the sample), and identity fields fall back to an empty string so the
  // sample studio details can never leak into a real proposal.
  const merged: ProjectProposalProps = hasCallerData
    ? {
        accentColor: callerData.accentColor,
        budget: callerData.budget,
        client: callerData.client ?? "",
        company: callerData.company ?? "",
        date: callerData.date ?? "",
        deliverables: callerData.deliverables,
        milestones: callerData.milestones,
        nextSteps: callerData.nextSteps,
        projectTitle: callerData.projectTitle ?? "",
        stats: callerData.stats,
      }
    : sampleData;
  return (
    <PdfcnThemeProvider theme={theme}>
      <ProjectProposalContent data={merged} />
    </PdfcnThemeProvider>
  );
};
