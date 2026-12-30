import type { CSSProperties } from "react";

import { PdfImage } from "@/registry/bases/takumi/components/pdf-image/pdf-image";
import { PdfQRCode } from "@/registry/bases/takumi/components/qrcode/qrcode";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import { resolveColor } from "@/registry/bases/takumi/lib/resolve-color";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { EventTicketData } from "./event-ticket.types";

// Sample data — replace with your own props or data source
const sampleData: EventTicketData = {
  accentColor: "#52525b",
  address: "123 Main St, Las Vegas, NV",
  doorsOpen: "8:00 AM",
  eventDate: "May 15, 2026",
  eventName: "ShadCN Labs Conf",
  eventTime: "9:00 AM",
  logoUrl: "/favicon.png",
  organizer: "ShadCN Labs",
  seat: { number: "12", row: "3", section: "A" },
  socialLinks: [
    { platform: "X", url: "x.com/shadcn" },
    { platform: "Instagram", url: "instagram.com/shadcn" },
  ],
  terms: "Ticket is non-transferable. All sales final. No re-entry.",
  ticketNumber: "TKT-00142",
  ticketType: "VIP",
  venue: "Convention Center",
};

// Standard event ticket, 7" x 3.5", expressed in PDF points (72 dpi)
const TICKET_SIZE = { height: 252, width: 504 };

const STUB_WIDTH = 120;

const STRIPE_WIDTH = 8;

const NOTCH_RADIUS = 8;

const hexRgb = (color: string): [number, number, number] | null => {
  const hex = color.trim().replace(/^#/, "");

  if (/^[0-9a-f]{3}$/i.test(hex)) {
    return [
      Number.parseInt(hex[0] + hex[0], 16),
      Number.parseInt(hex[1] + hex[1], 16),
      Number.parseInt(hex[2] + hex[2], 16),
    ];
  }

  if (/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(hex)) {
    return [
      Number.parseInt(hex.slice(0, 2), 16),
      Number.parseInt(hex.slice(2, 4), 16),
      Number.parseInt(hex.slice(4, 6), 16),
    ];
  }

  return null;
};

const inkOnAccent = (accent: string, light: string, dark: string) => {
  const rgb = hexRgb(accent);

  if (!rgb) {
    return dark;
  }

  const [r, g, b] = rgb;
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return luminance > 0.55 ? dark : light;
};

const socialHandle = (url: string) => {
  const clean = url
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/$/, "");
  const parts = clean.split("/").filter(Boolean);
  const handle = parts.at(-1);

  if (parts.length > 1 && handle) {
    return handle.startsWith("@") ? handle : `@${handle}`;
  }

  return clean;
};

const EventTicketContent = ({ data }: { data: EventTicketData }) => {
  const theme = usePdfcnTheme();
  const paper = theme.colors.background;
  const ink = theme.colors.foreground;
  const quiet = theme.colors.mutedForeground;

  const accent = resolveColor(
    data.accentColor ?? theme.colors.primary,
    theme.colors
  );
  const onAccent = inkOnAccent(accent, paper, ink);

  const styles = {
    admit: {
      color: onAccent,
      fontSize: "7pt",
      fontWeight: "bold",
      letterSpacing: "2pt",
      textTransform: "uppercase",
    },
    body: {
      flex: 1,
      justifyContent: "space-between",
      paddingBottom: "16pt",
      paddingLeft: "20pt",
      paddingRight: "18pt",
      paddingTop: "18pt",
    },
    brand: {
      alignItems: "center",
      flexDirection: "row",
      gap: "8pt",
      marginBottom: "14pt",
    },
    fact: {
      flexShrink: 1,
      minWidth: 0,
      paddingRight: "12pt",
    },
    facts: {
      flexDirection: "row",
    },
    footer: {
      alignItems: "center",
      flexDirection: "row",
      gap: "12pt",
      marginTop: "10pt",
    },
    label: {
      color: quiet,
      fontSize: "7pt",
      fontWeight: "bold",
      letterSpacing: "1.2pt",
      marginBottom: "3pt",
      textTransform: "uppercase",
    },
    logo: { borderRadius: "3pt", height: "14pt", width: "14pt" },
    notch: {
      backgroundColor: paper,
      borderRadius: `${NOTCH_RADIUS}pt`,
      height: `${NOTCH_RADIUS * 2}pt`,
      left: `${TICKET_SIZE.width - STUB_WIDTH - NOTCH_RADIUS}pt`,
      position: "absolute",
      width: `${NOTCH_RADIUS * 2}pt`,
    },
    organizer: {
      color: quiet,
      fontSize: "8pt",
      fontWeight: "bold",
      letterSpacing: "1.1pt",
      textTransform: "uppercase",
    },
    page: {
      backgroundColor: paper,
      boxSizing: "border-box",
      flexDirection: "row",
      height: `${TICKET_SIZE.height}pt`,
      overflow: "hidden",
      position: "relative",
      width: `${TICKET_SIZE.width}pt`,
    },
    pill: {
      backgroundColor: accent,
      borderRadius: "9pt",
      marginLeft: "auto",
      paddingBottom: "3pt",
      paddingLeft: "8pt",
      paddingRight: "8pt",
      paddingTop: "3pt",
    },
    pillText: {
      color: onAccent,
      fontSize: "7pt",
      fontWeight: "bold",
      letterSpacing: "1.2pt",
      textTransform: "uppercase",
    },
    qr: {
      backgroundColor: "#ffffff",
      borderRadius: "6pt",
      padding: "5pt",
    },
    serial: {
      color: onAccent,
      fontSize: "7pt",
      fontWeight: "bold",
      letterSpacing: "1.1pt",
      textTransform: "uppercase",
    },
    socialItem: {
      alignItems: "center",
      flexDirection: "row",
      gap: "4pt",
    },
    socialLabel: {
      color: quiet,
      fontSize: "6.5pt",
      fontWeight: "bold",
      letterSpacing: "0.4pt",
      textTransform: "uppercase",
    },
    socialList: {
      alignItems: "center",
      flexDirection: "row",
      gap: "8pt",
    },
    socialValue: {
      color: quiet,
      fontSize: "6.5pt",
    },
    stripe: {
      backgroundColor: accent,
      width: `${STRIPE_WIDTH}pt`,
    },
    stub: {
      alignItems: "center",
      backgroundColor: accent,
      borderLeftColor: paper,
      borderLeftStyle: "dashed",
      borderLeftWidth: "1.5pt",
      justifyContent: "space-between",
      paddingBottom: "14pt",
      paddingLeft: "12pt",
      paddingRight: "12pt",
      paddingTop: "16pt",
      width: `${STUB_WIDTH}pt`,
    },
    terms: {
      color: quiet,
      flex: 1,
      fontSize: "6.5pt",
      lineHeight: 1.4,
      paddingRight: "8pt",
    },
    title: {
      color: ink,
      fontSize: "26pt",
      fontWeight: "bold",
      letterSpacing: "-0.6pt",
      lineHeight: 1.08,
      marginBottom: "8pt",
    },
    value: {
      color: ink,
      fontSize: "12pt",
      fontWeight: "bold",
    },
    venue: {
      color: quiet,
      fontSize: "10pt",
      lineHeight: 1.4,
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <div style={{ display: "flex", ...styles.page }}>
      <div
        style={{ display: "flex", flexDirection: "column", ...styles.stripe }}
      />

      <div style={{ display: "flex", flexDirection: "column", ...styles.body }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", ...styles.brand }}>
            {data.logoUrl && (
              <PdfImage fit="contain" src={data.logoUrl} style={styles.logo} />
            )}
            <Text noMargin style={styles.organizer}>
              {data.organizer ?? "Event ticket"}
            </Text>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.pill,
              }}
            >
              <Text noMargin style={styles.pillText}>
                {data.ticketType}
              </Text>
            </div>
          </div>
          <Text noMargin style={styles.title}>
            {data.eventName}
          </Text>
          <Text noMargin style={styles.venue}>
            {data.venue}
          </Text>
          <Text noMargin style={styles.venue}>
            {data.address}
          </Text>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", ...styles.facts }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.fact,
              }}
            >
              <Text noMargin style={styles.label}>
                Date
              </Text>
              <Text noMargin style={styles.value}>
                {data.eventDate}
              </Text>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                ...styles.fact,
              }}
            >
              <Text noMargin style={styles.label}>
                Time
              </Text>
              <Text noMargin style={styles.value}>
                {data.eventTime}
              </Text>
            </div>
            {data.doorsOpen && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  ...styles.fact,
                }}
              >
                <Text noMargin style={styles.label}>
                  Doors
                </Text>
                <Text noMargin style={styles.value}>
                  {data.doorsOpen}
                </Text>
              </div>
            )}
            {data.seat && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  ...styles.fact,
                }}
              >
                <Text noMargin style={styles.label}>
                  Seat
                </Text>
                <Text noMargin style={styles.value}>
                  {`${data.seat.section}–${data.seat.row}–${data.seat.number}`}
                </Text>
              </div>
            )}
          </div>
          {(data.terms ||
            (data.socialLinks && data.socialLinks.length > 0)) && (
            <div style={{ display: "flex", ...styles.footer }}>
              {data.terms && (
                <Text noMargin style={styles.terms}>
                  {data.terms}
                </Text>
              )}
              {data.socialLinks && data.socialLinks.length > 0 && (
                <div style={{ display: "flex", ...styles.socialList }}>
                  {data.socialLinks.map((link) => (
                    <div
                      key={`${link.platform}-${link.url}`}
                      style={{ display: "flex", ...styles.socialItem }}
                    >
                      <Text noMargin style={styles.socialLabel}>
                        {link.platform}
                      </Text>
                      <Text noMargin style={styles.socialValue}>
                        {socialHandle(link.url)}
                      </Text>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", ...styles.stub }}>
        <Text noMargin style={styles.admit}>
          Admit one
        </Text>
        <div style={{ display: "flex", flexDirection: "column", ...styles.qr }}>
          {data.qrCodeUrl ? (
            <PdfImage
              fit="contain"
              height={68}
              src={data.qrCodeUrl}
              width={68}
            />
          ) : (
            <PdfQRCode
              backgroundColor="#ffffff"
              color="#000000"
              size={68}
              value={data.ticketNumber}
            />
          )}
        </div>
        <Text noMargin style={styles.serial}>
          {data.ticketNumber}
        </Text>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.notch,
          top: `${-NOTCH_RADIUS}pt`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          ...styles.notch,
          bottom: `${-NOTCH_RADIUS}pt`,
        }}
      />
    </div>
  );
};

export const EventTicketDocument = ({
  theme,
  data = sampleData,
}: {
  theme?: PdfcnTheme;
  data?: EventTicketData;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <EventTicketContent data={data} />
  </PdfcnThemeProvider>
);
