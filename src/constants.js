// src/constants.js
// Shared constants used across all components

// The 4 pipeline stages in order
export const STATUSES = [
  "Applied",
  "Interview Scheduled",
  "Rejected",
  "Offer Received",
];

// Maps each status to the next stage (used by "Move" button)
export const NEXT_STATUS = {
  "Applied":             "Interview Scheduled",
  "Interview Scheduled": "Offer Received",
  // "Rejected" and "Offer Received" have no next stage
};

// CSS class suffix per column
export const STATUS_CLASS = {
  "Applied":             "applied",
  "Interview Scheduled": "interview",
  "Rejected":            "rejected",
  "Offer Received":      "offer",
};

// Column header icons
export const STATUS_ICON = {
  "Applied":             "📋",
  "Interview Scheduled": "🗓️",
  "Rejected":            "✖️",
  "Offer Received":      "🎉",
};

// Empty-state icons
export const STATUS_EMOJI = {
  "Applied":             "📨",
  "Interview Scheduled": "💬",
  "Rejected":            "❌",
  "Offer Received":      "🎁",
};

// Avatar background colours (cycled by company name initial)
const AVATAR_COLORS = [
  "#3b82f6","#8b5cf6","#ec4899",
  "#f59e0b","#10b981","#06b6d4",
  "#f97316","#6366f1",
];

// Returns a deterministic colour based on company name
export function avatarColor(name) {
  const i = ((name || "?").charCodeAt(0)) % AVATAR_COLORS.length;
  return AVATAR_COLORS[i];
}
