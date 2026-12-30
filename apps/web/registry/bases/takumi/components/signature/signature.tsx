import type { CSSProperties } from "react";

import {
  usePdfcnTheme,
  useSafeMemo,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

export type SignatureVariant = "single" | "double" | "inline";

/**
 * Signature signer properties.
 * Props - `label` | `name` | `title` | `date`
 * @see {@link SignatureSigner}
 */
export interface SignatureSigner {
  label?: string;
  name?: string;
  title?: string;
  date?: string;
}

/**
 * Signature block properties.
 * Props - `variant` | `label` | `name` | `title` | `date` | `signers` | `style`
 * @see {@link PdfSignatureBlockProps}
 */
export interface PdfSignatureBlockProps {
  /**
   * Layout variant: [single, double, inline]
   * @default 'single'
   */
  variant?: SignatureVariant;
  label?: string;
  name?: string;
  title?: string;
  date?: string;
  signers?: [SignatureSigner, SignatureSigner];
  style?: CSSProperties;
}

const createSignatureStyles = (t: PdfcnTheme) => {
  const { spacing, fontWeights, typography } = t.primitives;
  return {
    block: { flex: 1, minWidth: "140pt" },
    container: {
      marginBottom: `${t.spacing.componentGap}pt`,
      marginTop: `${t.spacing.sectionGap}pt`,
    },
    dateText: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.xs}pt`,
      marginTop: "1pt",
    },
    doubleRow: {
      flexDirection: "row",
      gap: `${spacing[8]}pt`,
      justifyContent: "space-between",
    },
    inlineLabel: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
    },
    inlineLine: {
      borderBottomColor: t.colors.foreground,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      height: `${spacing[5]}pt`,
      minWidth: "120pt",
      paddingLeft: `${spacing[2]}pt`,
      paddingRight: `${spacing[2]}pt`,
    },
    inlineName: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
    },
    inlineRow: {
      alignItems: "center",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: `${spacing[3]}pt`,
    },
    label: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
      marginBottom: `${spacing[1]}pt`,
    },
    line: {
      borderBottomColor: t.colors.foreground,
      borderBottomStyle: "solid",
      borderBottomWidth: "1pt",
      marginBottom: `${spacing[1]}pt`,
      minHeight: `${spacing[6]}pt`,
    },
    name: {
      color: t.colors.foreground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${t.typography.body.fontSize}pt`,
      fontWeight: fontWeights.semibold,
    },
    titleText: {
      color: t.colors.mutedForeground,
      fontFamily: t.typography.body.fontFamily,
      fontSize: `${typography.sm}pt`,
    },
  } satisfies Record<string, CSSProperties>;
};

const renderSignerBlock = (
  signer: SignatureSigner,
  styles: ReturnType<typeof createSignatureStyles>
) => (
  <div style={{ display: "flex", flexDirection: "column", ...styles.block }}>
    {signer.label ? <span style={styles.label}>{signer.label}</span> : null}
    <div style={{ display: "flex", flexDirection: "column", ...styles.line }} />
    {signer.name ? <span style={styles.name}>{signer.name}</span> : null}
    {signer.title ? <span style={styles.titleText}>{signer.title}</span> : null}
    {signer.date ? <span style={styles.dateText}>{signer.date}</span> : null}
  </div>
);

export const PdfSignatureBlock = ({
  variant = "single",
  label = "Signature",
  name,
  title,
  date,
  signers,
  style,
}: PdfSignatureBlockProps) => {
  const theme = usePdfcnTheme();
  const styles = useSafeMemo(() => createSignatureStyles(theme), [theme]);
  const containerStyles: CSSProperties[] = [styles.container];
  if (style) {
    containerStyles.push(style);
  }

  if (variant === "inline") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...Object.assign(
            {},
            ...[{ breakInside: "avoid" }, containerStyles].flat()
          ),
        }}
      >
        <div style={{ display: "flex", ...styles.inlineRow }}>
          <span style={styles.inlineLabel}>{`${label}:`}</span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              ...styles.inlineLine,
            }}
          />
          {name ? <span style={styles.inlineName}>{name}</span> : null}
        </div>
      </div>
    );
  }

  if (variant === "double") {
    const [first, second] = signers ?? [
      { date: "", label: "Authorized by", name: "", title: "" },
      { date: "", label: "Approved by", name: "", title: "" },
    ];
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...Object.assign(
            {},
            ...[{ breakInside: "avoid" }, containerStyles].flat()
          ),
        }}
      >
        <div style={{ display: "flex", ...styles.doubleRow }}>
          {renderSignerBlock(first, styles)}
          {renderSignerBlock(second, styles)}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...Object.assign(
          {},
          ...[{ breakInside: "avoid" }, containerStyles].flat()
        ),
      }}
    >
      {renderSignerBlock({ date, label, name, title }, styles)}
    </div>
  );
};
