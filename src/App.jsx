// src/App.jsx
// Root component — owns all state, Firebase listeners,
// and renders the full layout shell.

import { useState, useEffect } from "react";
import { ref, onValue, push, update, remove } from "firebase/database";
import { db } from "../firebaseConfig";

import Sidebar       from "./components/Sidebar";
import StatCards     from "./components/StatCards";
import KanbanColumn  from "./components/KanbanColumn";
import AddJobModal   from "./components/AddJobModal";
import { STATUSES }  from "./constants";

export default function App() {
  const [jobs,        setJobs]        = useState([]);   // all jobs from Firebase
  const [modalOpen,   setModalOpen]   = useState(false); // add-job modal visibility
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile sidebar toggle

  // ── Subscribe to /jobs/ in Firebase Realtime Database ──
  // Runs once on mount; updates state on every remote change.
  useEffect(() => {
    const jobsRef = ref(db, "jobs");

    const unsubscribe = onValue(jobsRef, (snapshot) => {
      const data = snapshot.val() || {};
      // Convert the key→object map into a flat array
      const arr = Object.entries(data).map(([id, val]) => ({ id, ...val }));
      // Sort newest-first by dateApplied
      arr.sort((a, b) => (b.dateApplied || "").localeCompare(a.dateApplied || ""));
      setJobs(arr);
    });

    // Detach the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  // ── Add a new job → push to /jobs/ ──
  async function handleAdd(formData) {
    const jobsRef = ref(db, "jobs");
    await push(jobsRef, {
      company:     formData.company.trim(),
      title:       formData.title.trim(),
      dateApplied: formData.dateApplied,
      url:         formData.url.trim(),
      status:      formData.status,
      createdAt:   Date.now(),
    });
  }

  // ── Move a job to a new status → update /jobs/<id>/status ──
  async function handleMove(id, newStatus) {
    const jobRef = ref(db, `jobs/${id}`);
    await update(jobRef, { status: newStatus });
  }

  // ── Delete a job → remove /jobs/<id> ──
  async function handleDelete(id) {
    const jobRef = ref(db, `jobs/${id}`);
    await remove(jobRef);
  }

  // Group jobs by status for the Kanban columns
  const byStatus = STATUSES.reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s);
    return acc;
  }, {});

  return (
    <div className="app-shell">
      {/* ── Left sidebar ── */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* ── Main content area ── */}
      <div className="main-content">

        {/* ── Top bar ── */}
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Hamburger shown only on mobile (CSS controls visibility) */}
            <button className="hamburger" onClick={() => setSidebarOpen((o) => !o)}>
              ☰
            </button>
            <div className="topbar-title">
              Kanban Board
              <span>{jobs.length} application{jobs.length !== 1 ? "s" : ""}</span>
            </div>
          </div>
          <button className="btn-add" onClick={() => setModalOpen(true)}>
            <span>＋</span> Add Application
          </button>
        </header>

        {/* ── Page body ── */}
        <main className="content-area">

          {/* Dashboard stat cards */}
          <StatCards jobs={jobs} />

          {/* Board heading */}
          <div className="board-header">
            <h2>📋 Application Pipeline</h2>
            <span className="board-meta">Use "Move" buttons to advance applications</span>
          </div>

          {/* 4-column Kanban board */}
          <div className="kanban-board">
            {STATUSES.map((status) => (
              <KanbanColumn
                key={status}
                status={status}
                jobs={byStatus[status]}
                onMove={handleMove}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </main>
      </div>

      {/* ── Add Job modal (only mounted when open) ── */}
      {modalOpen && (
        <AddJobModal
          onAdd={handleAdd}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
