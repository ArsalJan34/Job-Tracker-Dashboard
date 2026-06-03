// src/components/JobCard.jsx
// A single job application card with Move and Delete actions.

import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { NEXT_STATUS, avatarColor } from "../constants";

export default function JobCard({ job, onMove, onDelete }) {
  const [removing,    setRemoving]    = useState(false); // triggers exit animation
  const [confirmOpen, setConfirmOpen] = useState(false); // delete confirm dialog

  // Animate card out, then tell parent to delete
  function handleDeleteConfirmed() {
    setConfirmOpen(false);
    setRemoving(true);
    setTimeout(() => onDelete(job.id), 220);
  }

  const initial  = (job.company || "?")[0].toUpperCase();
  const color    = avatarColor(job.company);
  const next     = NEXT_STATUS[job.status]; // undefined when at final stage

  // Safely extract hostname from URL for display
  function displayUrl(url) {
    try { return new URL(url).hostname; }
    catch { return url; }
  }

  return (
    <>
      <div className={`job-card${removing ? " removing" : ""}`}>

        {/* ── Avatar + company/title ── */}
        <div className="card-top">
          <div className="card-avatar" style={{ background: color }}>
            {initial}
          </div>
          <div className="card-info">
            <div className="card-company">{job.company}</div>
            <div className="card-title">{job.title}</div>
          </div>
        </div>

        {/* ── Date + optional URL ── */}
        <div className="card-meta">
          <span className="card-date">📅 {job.dateApplied}</span>
          {job.url && (
            <a
              className="card-url-link"
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              🔗 {displayUrl(job.url)}
            </a>
          )}
        </div>

        {/* ── Move + Delete buttons ── */}
        <div className="card-actions">
          <button
            className="btn-move"
            disabled={!next}
            title={next ? `Move to "${next}"` : "Final stage"}
            onClick={() => next && onMove(job.id, next)}
          >
            {next ? `→ ${next}` : "✓ Final Stage"}
          </button>
          <button
            className="btn-delete"
            title="Delete application"
            onClick={() => setConfirmOpen(true)}
          >
            🗑
          </button>
        </div>
      </div>

      {/* Confirm dialog rendered on top when open */}
      {confirmOpen && (
        <ConfirmDialog
          company={job.company}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </>
  );
}
