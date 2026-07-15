// src/components/sections/ActivitySection.jsx
import { useState, useEffect, useMemo } from "react";
import Section from "../common/Section";
import { githubUsername } from "../../data/activity";

const CELL = 11;
const GAP = 3;
const MONTH_LABEL_HEIGHT = 16;
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

// Blue scale matching the original accent color (#5865F2), tuned so the
// empty state reads as dark (GitHub-style) instead of white.
const EMPTY_COLOR = "rgba(255,255,255,0.06)";
const LEVEL_COLORS = ["#2a2f6b", "#3d46a1", "#4f59c9", "#5865F2"];

function colorForCount(count, max) {
  if (!count) return EMPTY_COLOR;
  if (max <= 0) return LEVEL_COLORS[0];
  const ratio = count / max;
  if (ratio > 0.75) return LEVEL_COLORS[3];
  if (ratio > 0.5) return LEVEL_COLORS[2];
  if (ratio > 0.25) return LEVEL_COLORS[1];
  return LEVEL_COLORS[0];
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ActivitySection() {
  const [contributions, setContributions] = useState(null);
  const [total, setTotal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`
        );
        if (!res.ok) throw new Error("GitHub contributions API error");
        const data = await res.json();

        setContributions(data.contributions || []);
        const totals = data.total || {};
        const totalCount = Object.values(totals).reduce((sum, n) => sum + n, 0);
        setTotal(totalCount);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchContributions();
  }, []);

  // Group days into GitHub-style Sunday-start weeks, and figure out where
  // each month label should sit above the grid.
  const { weeks, monthLabels, maxCount } = useMemo(() => {
    if (!contributions || contributions.length === 0) {
      return { weeks: [], monthLabels: [], maxCount: 0 };
    }

    const days = [...contributions].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Pad the front so the first column starts on a Sunday.
    const firstDay = new Date(days[0].date + "T00:00:00").getDay();
    const padded = [...Array(firstDay).fill(null), ...days];

    const weeksArr = [];
    for (let i = 0; i < padded.length; i += 7) {
      weeksArr.push(padded.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = null;
    weeksArr.forEach((week, colIndex) => {
      const firstReal = week.find((d) => d);
      if (!firstReal) return;
      const month = new Date(firstReal.date + "T00:00:00").getMonth();
      if (month !== lastMonth) {
        labels.push({ colIndex, label: new Date(firstReal.date + "T00:00:00").toLocaleDateString("en-US", { month: "short" }) });
        lastMonth = month;
      }
    });

    const max = Math.max(...days.map((d) => d.count), 0);

    return { weeks: weeksArr, monthLabels: labels, maxCount: max };
  }, [contributions]);

  const width = weeks.length * (CELL + GAP);
  const height = 7 * (CELL + GAP);

  return (
    <Section title="GitHub Activity" textAlign="left">

      <div
        style={{
          background: "#0d0f13",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "12px",
          padding: "18px 20px",
          overflowX: "auto",
        }}
      >
        {loading && (
          <p style={{ color: "#949BA4", fontSize: "13px", padding: "16px 0", textAlign: "left" }}>
            Loading contribution graph...
          </p>
        )}

        {error && (
          <p style={{ color: "#949BA4", fontSize: "13px", padding: "16px 0", textAlign: "left" }}>
            Couldn't load contributions right now — check back later.
          </p>
        )}

        {!loading && !error && weeks.length > 0 && (
          <>
            <p style={{ color: "#DBDEE1", fontSize: "13px", margin: "0 0 12px", textAlign: "left" }}>
              {total?.toLocaleString()} contributions in the last year
            </p>

            <div style={{ display: "flex", minWidth: `${width + 30}px` }}>
              {/* day-of-week labels */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: `${GAP}px`,
                  marginTop: `${MONTH_LABEL_HEIGHT}px`,
                  marginRight: "6px",
                }}
              >
                {DAY_LABELS.map((label, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${CELL}px`,
                      lineHeight: `${CELL}px`,
                      fontSize: "10px",
                      color: "#7A7F87",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div>
                {/* month labels */}
                <div style={{ position: "relative", height: `${MONTH_LABEL_HEIGHT}px` }}>
                  {monthLabels.map(({ colIndex, label }) => (
                    <span
                      key={`${label}-${colIndex}`}
                      style={{
                        position: "absolute",
                        left: `${colIndex * (CELL + GAP)}px`,
                        fontSize: "10px",
                        color: "#7A7F87",
                      }}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* grid */}
                <div style={{ display: "flex", gap: `${GAP}px` }}>
                  {weeks.map((week, wi) => (
                    <div key={wi} style={{ display: "flex", flexDirection: "column", gap: `${GAP}px` }}>
                      {week.map((day, di) =>
                        day ? (
                          <div
                            key={di}
                            title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                            style={{
                              width: `${CELL}px`,
                              height: `${CELL}px`,
                              borderRadius: "2px",
                              background: colorForCount(day.count, maxCount),
                            }}
                          />
                        ) : (
                          <div key={di} style={{ width: `${CELL}px`, height: `${CELL}px` }} />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* legend */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <span style={{ fontSize: "10px", color: "#7A7F87" }}>Less</span>
              {[EMPTY_COLOR, ...LEVEL_COLORS].map((color, i) => (
                <div
                  key={i}
                  style={{ width: `${CELL}px`, height: `${CELL}px`, borderRadius: "2px", background: color }}
                />
              ))}
              <span style={{ fontSize: "10px", color: "#7A7F87" }}>More</span>
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
