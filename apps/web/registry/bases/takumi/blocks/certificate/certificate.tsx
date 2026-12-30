import type { CSSProperties } from "react";

import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { CertificateData } from "./certificate.types";

// Sample data — replace with your own props or data source
const sampleData: CertificateData = {
  courseTitle: "Advanced Data Visualisation",
  date: "13 September 2026",
  eyebrow: "Certificate of completion",
  message:
    "Awarded in recognition of outstanding work across twelve weeks of study.",
  recipient: "Priya Shah",
  signers: [
    { name: "Dr. Helen Moore", role: "Programme Director" },
    { name: "Marcus Lee", role: "Head of Faculty" },
  ],
};

/** A4 landscape — certificates print landscape by convention. */
const CERTIFICATE_SIZE = { height: 595, width: 842 };
const PAGE_PADDING = 20;
const CONTENT_HEIGHT = CERTIFICATE_SIZE.height - PAGE_PADDING * 2;
const FRAME_PADDING = 4;
const FRAME_BORDER = 1.5;
const INNER_HEIGHT = CONTENT_HEIGHT - 2 * (FRAME_PADDING + FRAME_BORDER);

const CertificateContent = ({ data }: { data: CertificateData }) => {
  const theme = usePdfcnTheme();
  const { spacing, typography } = theme.primitives;
  const accent = resolveColor(data.accentColor ?? "primary", theme.colors);
  const showBorder = data.showBorder ?? true;

  const styles = {
    bodyFull: {
      alignItems: "center",
      height: `${CONTENT_HEIGHT}pt`,
      justifyContent: "center",
      paddingLeft: `${spacing[8]}pt`,
      paddingRight: `${spacing[8]}pt`,
    },
    courseTitle: {
      color: theme.colors.foreground,
      fontSize: `${typography.lg}pt`,
      fontWeight: "bold",
      marginTop: `${spacing[2]}pt`,
      textAlign: "center",
    },
    dateLine: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      marginTop: `${spacing[3]}pt`,
      textAlign: "center",
    },
    divider: {
      borderTopColor: accent,
      borderTopStyle: "solid",
      borderTopWidth: "2pt",
      marginTop: `${spacing[4]}pt`,
      width: "80pt",
    },
    eyebrow: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      letterSpacing: "2pt",
      textAlign: "center",
      textTransform: "uppercase",
    },
    frameInner: {
      alignItems: "center",
      borderColor: theme.colors.border,
      borderStyle: "solid",
      borderWidth: "0.5pt",
      height: `${INNER_HEIGHT}pt`,
      justifyContent: "center",
      paddingLeft: `${spacing[8]}pt`,
      paddingRight: `${spacing[8]}pt`,
    },
    frameOuter: {
      borderColor: accent,
      borderStyle: "solid",
      borderWidth: `${FRAME_BORDER}pt`,
      height: `${CONTENT_HEIGHT}pt`,
      padding: `${FRAME_PADDING}pt`,
    },
    logo: {
      alignSelf: "center",
      height: "36pt",
      marginBottom: `${spacing[4]}pt`,
    },
    message: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.sm}pt`,
      marginTop: `${spacing[4]}pt`,
      maxWidth: "440pt",
      textAlign: "center",
    },
    page: {
      boxSizing: "border-box",
      flexDirection: "column",
      height: `${CERTIFICATE_SIZE.height}pt`,
      padding: `${PAGE_PADDING}pt`,
      width: `${CERTIFICATE_SIZE.width}pt`,
    },
    recipient: {
      color: theme.colors.foreground,
      fontSize: "30pt",
      fontWeight: "bold",
      marginTop: `${spacing[4]}pt`,
      textAlign: "center",
    },
    signerBlock: {
      alignItems: "center",
      width: "170pt",
    },
    signerLine: {
      borderTopColor: theme.colors.foreground,
      borderTopStyle: "solid",
      borderTopWidth: "1pt",
      marginBottom: `${spacing[2]}pt`,
      width: "100%",
    },
    signerName: {
      color: theme.colors.foreground,
      fontSize: `${typography.sm}pt`,
      fontWeight: "bold",
      textAlign: "center",
    },
    signerRole: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.xs}pt`,
      marginTop: `${spacing[1]}pt`,
      textAlign: "center",
    },
    signersRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: `${spacing[8]}pt`,
      width: "100%",
    },
    subtitle: {
      color: theme.colors.mutedForeground,
      fontSize: `${typography.sm}pt`,
      marginTop: `${spacing[4]}pt`,
      textAlign: "center",
    },
    watermark: {
      alignItems: "center",
      bottom: 0,
      justifyContent: "center",
      left: 0,
      position: "absolute",
      right: 0,
      top: 0,
    },
  } satisfies Record<string, CSSProperties>;

  const content = (
    <>
      {data.watermarkImageUrl ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.watermark,
          }}
        >
          <PdfImage
            fit="contain"
            height={240}
            src={data.watermarkImageUrl}
            style={{ opacity: data.watermarkOpacity ?? 0.08 }}
          />
        </div>
      ) : null}
      {data.logoUrl ? (
        <PdfImage src={data.logoUrl} style={styles.logo} />
      ) : null}
      <Text noMargin style={styles.eyebrow}>
        {data.eyebrow ?? "Certificate of completion"}
      </Text>
      <Text noMargin style={styles.recipient}>
        {data.recipient}
      </Text>
      <Text noMargin style={styles.subtitle}>
        has successfully completed
      </Text>
      <Text noMargin style={styles.courseTitle}>
        {data.courseTitle}
      </Text>

      <div
        style={{ display: "flex", flexDirection: "column", ...styles.divider }}
      />

      {data.message ? (
        <Text noMargin style={styles.message}>
          {data.message}
        </Text>
      ) : null}
      <Text noMargin style={styles.dateLine}>
        {`Awarded on ${data.date}`}
      </Text>

      <div style={{ display: "flex", ...styles.signersRow }}>
        {data.signers.map((signer) => (
          <div
            key={signer.name}
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.signerBlock,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.signerLine,
              }}
            />
            <Text noMargin style={styles.signerName}>
              {signer.name}
            </Text>
            <Text noMargin style={styles.signerRole}>
              {signer.role}
            </Text>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", ...styles.page }}>
      {showBorder ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.frameOuter,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.frameInner,
            }}
          >
            {content}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            ...styles.bodyFull,
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
};

const stripUndefined = <T extends object>(obj?: T): Partial<T> =>
  Object.fromEntries(
    Object.entries((obj ?? {}) as Record<string, unknown>).filter(
      ([, value]) => value !== undefined
    )
  ) as Partial<T>;

export const CertificateDocument = ({
  theme,
  data,
  ...props
}: {
  theme?: PdfcnTheme;
  data?: CertificateData;
} & Partial<CertificateData>) => {
  const callerData = { ...stripUndefined(data), ...stripUndefined(props) };
  // Sample signers and messages must never appear on a real certificate.
  const merged: CertificateData =
    Object.keys(callerData).length > 0
      ? { ...sampleData, message: undefined, signers: [], ...callerData }
      : sampleData;

  return (
    <PdfcnThemeProvider theme={theme}>
      <CertificateContent data={merged} />
    </PdfcnThemeProvider>
  );
};
