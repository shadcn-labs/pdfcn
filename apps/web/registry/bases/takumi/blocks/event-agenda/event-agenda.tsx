import type { CSSProperties } from "react";

import { Section } from "@/registry/bases/takumi/components/section/section";
import { Text } from "@/registry/bases/takumi/components/text/text";
import {
  PdfcnThemeProvider,
  usePdfcnTheme,
} from "@/registry/bases/takumi/components/theme-provider";
import type { PdfcnTheme } from "@/registry/types/pdf-themes";

import type { EventAgendaProps, Session } from "./event-agenda.types";
import { sampleEventAgendaData } from "./event-agenda.types";

interface TimeSlotGroup {
  sessions: Session[];
  time: string;
}

const groupSessionsByTime = (sessions: Session[]): TimeSlotGroup[] => {
  const groups: TimeSlotGroup[] = [];
  const map = new Map<string, Session[]>();

  for (const session of sessions) {
    const existing = map.get(session.time);
    if (existing) {
      existing.push(session);
    } else {
      const list = [session];
      map.set(session.time, list);
      groups.push({ sessions: list, time: session.time });
    }
  }

  return groups;
};

export const EventAgendaContent = ({ data }: { data: EventAgendaProps }) => {
  const theme = usePdfcnTheme();
  const accent = data.accentColor ?? theme.colors.primary;

  const trackColorMap = new Map<string, string>();
  if (data.tracks) {
    for (const track of data.tracks) {
      trackColorMap.set(track.name.toLowerCase(), track.color);
    }
  }

  const styles = {
    breakBadge: {
      backgroundColor: theme.colors.muted,
      borderColor: theme.colors.border,
      borderRadius: "4pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      paddingBottom: "2pt",
      paddingLeft: "6pt",
      paddingRight: "6pt",
      paddingTop: "2pt",
    },
    breakCard: {
      backgroundColor: theme.colors.muted,
      borderColor: theme.colors.border,
      borderRadius: "6pt",
      borderStyle: "dashed",
      borderWidth: "1pt",
      flex: 1,
      paddingBottom: "7pt",
      paddingLeft: "10pt",
      paddingRight: "10pt",
      paddingTop: "7pt",
    },
    dayBanner: {
      alignItems: "center",
      backgroundColor: theme.colors.muted,
      borderColor: theme.colors.border,
      borderRadius: "6pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: "10pt",
      marginTop: "8pt",
      paddingBottom: "6pt",
      paddingLeft: "12pt",
      paddingRight: "12pt",
      paddingTop: "6pt",
    },
    footerContainer: {
      borderTopColor: theme.colors.border,
      borderTopStyle: "solid",
      borderTopWidth: "1pt",
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: "auto",
      paddingTop: "8pt",
    },
    headerContainer: {
      borderBottomColor: theme.colors.border,
      borderBottomStyle: "solid",
      borderBottomWidth: "1.5pt",
      flexDirection: "row",
      justifyContent: "space-between",
      paddingBottom: "10pt",
    },
    legendContainer: {
      alignItems: "center",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: "6pt",
      marginBottom: "8pt",
    },
    legendDot: {
      borderRadius: "3pt",
      height: "7pt",
      marginRight: "4pt",
      width: "7pt",
    },
    legendItem: {
      alignItems: "center",
      backgroundColor: theme.colors.muted,
      borderColor: theme.colors.border,
      borderRadius: "4pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      flexDirection: "row",
      paddingBottom: "2pt",
      paddingLeft: "6pt",
      paddingRight: "6pt",
      paddingTop: "2pt",
    },
    page: {
      backgroundColor: theme.colors.background,
      boxSizing: "border-box",
      minHeight: "841pt",
      padding: "32pt",
      position: "relative",
    },
    roomBadge: {
      backgroundColor: theme.colors.muted,
      borderColor: theme.colors.border,
      borderRadius: "3pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      paddingBottom: "1pt",
      paddingLeft: "5pt",
      paddingRight: "5pt",
      paddingTop: "1pt",
    },
    sessionCard: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderRadius: "6pt",
      borderStyle: "solid",
      borderWidth: "1pt",
      flex: 1,
      flexDirection: "column",
      paddingBottom: "7pt",
      paddingLeft: "10pt",
      paddingRight: "10pt",
      paddingTop: "7pt",
      position: "relative",
    },
    sessionsRow: {
      flex: 1,
      flexDirection: "row",
      gap: "8pt",
    },
    timeBox: {
      alignItems: "flex-start",
      flexDirection: "column",
      paddingTop: "2pt",
      width: "78pt",
    },
    timeSlotRow: {
      flexDirection: "row",
      marginBottom: "8pt",
    },
    trackBadge: {
      borderRadius: "3pt",
      paddingBottom: "1pt",
      paddingLeft: "6pt",
      paddingRight: "6pt",
      paddingTop: "1pt",
    },
  } satisfies Record<string, CSSProperties>;

  return (
    <>
      {data.days.map((day, dayIndex) => {
        const timeSlots = groupSessionsByTime(day.sessions);

        return (
          <div
            key={day.label}
            style={{ display: "flex", flexDirection: "column", ...styles.page }}
          >
            {/* Header */}
            <div style={{ display: "flex", ...styles.headerContainer }}>
              <div
                style={{
                  display: "flex",
                  flex: 1,
                  flexDirection: "column",
                  paddingRight: "16pt",
                }}
              >
                <Text
                  style={{
                    color: accent,
                    fontSize: "8.5pt",
                    fontWeight: "bold",
                    letterSpacing: "1.2pt",
                    marginBottom: "2pt",
                    textTransform: "uppercase",
                  }}
                  noMargin
                >
                  Event Agenda
                </Text>
                <Text
                  style={{
                    fontSize: "20pt",
                    fontWeight: "bold",
                    lineHeight: 1.2,
                    marginBottom: "4pt",
                  }}
                  noMargin
                >
                  {data.eventName}
                </Text>
                <Text
                  style={{
                    color: theme.colors.mutedForeground,
                    fontSize: "8.5pt",
                  }}
                  noMargin
                >
                  {data.date}
                  {data.endDate ? ` – ${data.endDate}` : ""} • {data.venue}
                </Text>
              </div>

              <div
                style={{
                  alignItems: "flex-end",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    backgroundColor: accent,
                    borderRadius: "4pt",
                    display: "flex",
                    flexDirection: "column",
                    paddingBottom: "4pt",
                    paddingLeft: "10pt",
                    paddingRight: "10pt",
                    paddingTop: "4pt",
                  }}
                >
                  <Text
                    style={{
                      color: "#ffffff",
                      fontSize: "10pt",
                      fontWeight: "bold",
                      letterSpacing: "0.8pt",
                      textTransform: "uppercase",
                    }}
                    noMargin
                  >
                    AGENDA
                  </Text>
                </div>
              </div>
            </div>

            {/* Day Title Banner */}
            <div style={{ display: "flex", ...styles.dayBanner }}>
              <div
                style={{
                  alignItems: "center",
                  display: "flex",
                  flexDirection: "row",
                  gap: "6pt",
                }}
              >
                <Text style={{ fontSize: "11pt", fontWeight: "bold" }} noMargin>
                  {day.label}
                </Text>
                <Text
                  style={{
                    color: theme.colors.mutedForeground,
                    fontSize: "9pt",
                  }}
                  noMargin
                >
                  — {day.date}
                </Text>
              </div>

              <Text
                style={{
                  color: theme.colors.mutedForeground,
                  fontSize: "8.5pt",
                  fontWeight: 600,
                }}
                noMargin
              >
                Day {dayIndex + 1} of {data.days.length}
              </Text>
            </div>

            {/* Track Legend (if available) */}
            {data.tracks && data.tracks.length > 0 && (
              <div style={{ display: "flex", ...styles.legendContainer }}>
                <Text
                  style={{
                    color: theme.colors.mutedForeground,
                    fontSize: "7.5pt",
                    fontWeight: "bold",
                    letterSpacing: "0.5pt",
                    marginRight: "4pt",
                    textTransform: "uppercase",
                  }}
                  noMargin
                >
                  Tracks:
                </Text>
                {data.tracks.map((track) => (
                  <div
                    key={track.name}
                    style={{ display: "flex", ...styles.legendItem }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        ...styles.legendDot,
                        backgroundColor: track.color,
                      }}
                    />
                    <Text
                      style={{ fontSize: "7.5pt", fontWeight: 600 }}
                      noMargin
                    >
                      {track.name}
                    </Text>
                  </div>
                ))}
              </div>
            )}

            {/* Sessions Time Grid */}
            <Section style={{ marginTop: "2pt" }}>
              {timeSlots.map((slot) => {
                const isSingleBreak =
                  slot.sessions.length === 1 && slot.sessions[0].isBreak;

                return (
                  <div
                    key={slot.time}
                    style={{ display: "flex", ...styles.timeSlotRow }}
                  >
                    {/* Time Column */}
                    <div style={{ display: "flex", ...styles.timeBox }}>
                      <Text
                        style={{
                          color: theme.colors.foreground,
                          fontSize: "9pt",
                          fontWeight: "bold",
                        }}
                        noMargin
                      >
                        {slot.time}
                      </Text>
                      {slot.sessions[0].endTime && (
                        <Text
                          style={{
                            color: theme.colors.mutedForeground,
                            fontSize: "7.5pt",
                          }}
                          noMargin
                        >
                          to {slot.sessions[0].endTime}
                        </Text>
                      )}
                    </div>

                    {/* Content Column */}
                    {isSingleBreak ? (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          ...styles.breakCard,
                        }}
                      >
                        <div
                          style={{
                            alignItems: "center",
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                          }}
                        >
                          <Text
                            style={{
                              color: theme.colors.foreground,
                              fontSize: "9.5pt",
                              fontWeight: "bold",
                            }}
                            noMargin
                          >
                            {slot.sessions[0].title}
                          </Text>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              ...styles.breakBadge,
                            }}
                          >
                            <Text
                              style={{
                                color: theme.colors.mutedForeground,
                                fontSize: "7pt",
                                fontWeight: "bold",
                                letterSpacing: "0.5pt",
                                textTransform: "uppercase",
                              }}
                              noMargin
                            >
                              Break
                            </Text>
                          </div>
                        </div>
                        {slot.sessions[0].description && (
                          <Text
                            style={{
                              color: theme.colors.mutedForeground,
                              fontSize: "7.5pt",
                              marginTop: "2pt",
                            }}
                            noMargin
                          >
                            {slot.sessions[0].description}
                          </Text>
                        )}
                      </div>
                    ) : (
                      <div style={{ display: "flex", ...styles.sessionsRow }}>
                        {slot.sessions.map((session, sIndex) => {
                          const trackColor = session.track
                            ? trackColorMap.get(session.track.toLowerCase())
                            : undefined;

                          return (
                            <div
                              key={`${session.title}-${sIndex}`}
                              style={{
                                display: "flex",
                                ...styles.sessionCard,
                                ...(trackColor
                                  ? {
                                      borderLeftColor: trackColor,
                                      borderLeftWidth: "3pt",
                                    }
                                  : {}),
                              }}
                            >
                              {/* Track & Room Metadata */}
                              <div
                                style={{
                                  alignItems: "center",
                                  display: "flex",
                                  flexDirection: "row",
                                  gap: "4pt",
                                  marginBottom: "3pt",
                                }}
                              >
                                {session.track && (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "column",
                                      ...styles.trackBadge,
                                      backgroundColor: trackColor
                                        ? `${trackColor}1A`
                                        : theme.colors.muted,
                                    }}
                                  >
                                    <Text
                                      style={{
                                        color:
                                          trackColor ?? theme.colors.foreground,
                                        fontSize: "7pt",
                                        fontWeight: "bold",
                                      }}
                                      noMargin
                                    >
                                      {session.track}
                                    </Text>
                                  </div>
                                )}
                                {session.room && (
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "column",
                                      ...styles.roomBadge,
                                    }}
                                  >
                                    <Text
                                      style={{
                                        color: theme.colors.mutedForeground,
                                        fontSize: "7pt",
                                        fontWeight: 600,
                                      }}
                                      noMargin
                                    >
                                      {session.room}
                                    </Text>
                                  </div>
                                )}
                              </div>

                              {/* Title */}
                              <Text
                                style={{
                                  fontSize: "9pt",
                                  fontWeight: "bold",
                                  lineHeight: 1.25,
                                }}
                                noMargin
                              >
                                {session.title}
                              </Text>

                              {/* Speaker */}
                              {session.speaker && (
                                <Text
                                  style={{
                                    color: accent,
                                    fontSize: "7.8pt",
                                    fontWeight: 600,
                                    marginTop: "2pt",
                                  }}
                                  noMargin
                                >
                                  {session.speaker}
                                </Text>
                              )}

                              {/* Description */}
                              {session.description && (
                                <Text
                                  style={{
                                    color: theme.colors.mutedForeground,
                                    fontSize: "7.2pt",
                                    lineHeight: 1.2,
                                    marginTop: "2pt",
                                  }}
                                  noMargin
                                >
                                  {session.description}
                                </Text>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </Section>

            {/* Footer */}
            <div style={{ display: "flex", ...styles.footerContainer }}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "1pt" }}
              >
                {data.wifiInfo && (
                  <Text
                    style={{
                      color: theme.colors.mutedForeground,
                      fontSize: "7.5pt",
                      fontWeight: 600,
                    }}
                    noMargin
                  >
                    Wi-Fi: {data.wifiInfo}
                  </Text>
                )}
                {data.emergencyContact && (
                  <Text
                    style={{
                      color: theme.colors.mutedForeground,
                      fontSize: "7.2pt",
                    }}
                    noMargin
                  >
                    {data.emergencyContact}
                  </Text>
                )}
              </div>

              <div
                style={{
                  alignItems: "flex-end",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Text
                  style={{
                    color: theme.colors.mutedForeground,
                    fontSize: "7.5pt",
                    fontWeight: 600,
                  }}
                  noMargin
                >
                  Page {dayIndex + 1} of {data.days.length}
                </Text>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export const EventAgendaDocument = ({
  theme,
  data = sampleEventAgendaData,
}: {
  theme?: PdfcnTheme;
  data?: EventAgendaProps;
}) => (
  <PdfcnThemeProvider theme={theme}>
    <EventAgendaContent data={data} />
  </PdfcnThemeProvider>
);

export { EventAgendaDocument as EventAgenda };
