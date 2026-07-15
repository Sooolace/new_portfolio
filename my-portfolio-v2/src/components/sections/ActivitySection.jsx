// src/components/sections/ActivitySection.jsx
import { useState, useEffect, useMemo } from "react";
import Section from "../common/Section";
import { githubUsername } from "../../data/activity";

const CELL = 11;
const GAP = 3;
const MONTH_LABEL_HEIGHT = 16;
const DAY_LABEL_WIDTH = 24;
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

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

  const { weeks, monthLabels, maxCount } = useMemo(() => {
    if (!contributions || contributions.length === 0) {
      return { weeks: [], monthLabels: [], maxCount: 0 };
    }

    const days = [...contributions].sort((a, b) => new Date(a.date) - new Date(b.date));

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

  // Natural (unscaled) pixel size of the grid — used as the SVG viewBox.
  // The SVG itself is rendered at width:100%, so it scales down to fit
  // whatever space is available instead of overflowing/scrolling.
  const gridWidth = weeks.length * (CELL + GAP) - GAP;
  const gridHeight = 7 * (CELL + GAP) - GAP;
  const svgWidth = DAY_LABEL_WIDTH + gridWidth;
  const svgHeight = MONTH_LABEL_HEIGHT + gridHeight;

  return (
    <Section title="GitHub Activity" textAlign="left">
<div
  style={{
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    padding: "18px 20px",
    boxSizing: "border-box",
    width: "100%",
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

            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              width="100%"
              height="auto"
              style={{ display: "block" }}
              preserveAspectRatio="xMinYMin meet"
            >
              {/* day-of-week labels */}
              {DAY_LABELS.map((label, i) =>
                label ? (
                  <text
                    key={i}
                    x={0}
                    y={MONTH_LABEL_HEIGHT + i * (CELL + GAP) + CELL - 2}
                    fontSize="10"
                    fill="#7A7F87"
                  >
                    {label}
                  </text>
                ) : null
              )}

              {/* month labels */}
              {monthLabels.map(({ colIndex, label }) => (
                <text
                  key={`${label}-${colIndex}`}
                  x={DAY_LABEL_WIDTH + colIndex * (CELL + GAP)}
                  y={MONTH_LABEL_HEIGHT - 5}
                  fontSize="10"
                  fill="#7A7F87"
                >
                  {label}
                </text>
              ))}

              {/* grid */}
              {weeks.map((week, wi) =>
                week.map((day, di) => {
                  if (!day) return null;
                  const x = DAY_LABEL_WIDTH + wi * (CELL + GAP);
                  const y = MONTH_LABEL_HEIGHT + di * (CELL + GAP);
                  return (
                    <rect
                      key={`${wi}-${di}`}
                      x={x}
                      y={y}
                      width={CELL}
                      height={CELL}
                      rx={2}
                      fill={colorForCount(day.count, maxCount)}
                    >
                      <title>
                        {`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                      </title>
                    </rect>
                  );
                })
              )}
            </svg>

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