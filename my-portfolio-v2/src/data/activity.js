// src/data/activity.js
export const githubUsername = "Sooolace"; // 👈 update this to your real GitHub username

export const eventTypeMap = {
  PushEvent: { label: "pushed to", symbol: "↑", color: "#3FB950" },
  PullRequestEvent: { label: "opened a pull request in", symbol: "⑃", color: "#8B93FF" },
  IssuesEvent: { label: "opened an issue in", symbol: "●", color: "#F0B232" },
  IssueCommentEvent: { label: "commented on an issue in", symbol: "💬", color: "#949BA4" },
  WatchEvent: { label: "starred", symbol: "★", color: "#E3B341" },
  CreateEvent: { label: "created", symbol: "+", color: "#3FB950" },
  ForkEvent: { label: "forked", symbol: "⑂", color: "#00A8FC" },
  PullRequestReviewEvent: { label: "reviewed a pull request in", symbol: "✓", color: "#8B93FF" },
};

// converts GitHub's ISO date into a relative "x time ago" string
export function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  const intervals = [
    { label: "y", secs: 31536000 },
    { label: "mo", secs: 2592000 },
    { label: "d", secs: 86400 },
    { label: "h", secs: 3600 },
    { label: "m", secs: 60 },
  ];
  for (const { label, secs } of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) return `${count}${label} ago`;
  }
  return "just now";
}