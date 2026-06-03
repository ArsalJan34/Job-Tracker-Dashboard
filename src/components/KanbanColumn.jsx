// src/components/KanbanColumn.jsx
// One Kanban column. Renders its header and list of JobCards.

import JobCard from "./JobCard";
import { STATUS_CLASS, STATUS_ICON, STATUS_EMOJI } from "../constants";

export default function KanbanColumn({ status, jobs, onMove, onDelete }) {
  const cls = STATUS_CLASS[status];

  return (
    <div className={`kanban-col col-${cls}`}>

      {/* Coloured top accent bar */}
      <div className="col-header-accent" />

      {/* Column header: dot + title + count badge */}
      <div className="col-header">
        <span className="col-dot" />
        <span className="col-title">
          {STATUS_ICON[status]} {status}
        </span>
        <span className="col-count">{jobs.length}</span>
      </div>

      {/* Cards list — or empty state */}
      <div className="col-cards">
        {jobs.length === 0 ? (
          <div className="col-empty">
            <div className="col-empty-icon">{STATUS_EMOJI[status]}</div>
            No applications yet
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onMove={onMove}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
