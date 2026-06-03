// src/components/AddJobModal.jsx
// Modal form for adding a new job application.

import { useState } from "react";
import { STATUSES } from "../constants";

export default function AddJobModal({ onAdd, onClose }) {
  // Controlled form — all fields in one state object
  const [form, setForm] = useState({
    company:     "",
    title:       "",
    dateApplied: new Date().toISOString().split("T")[0], // today
    url:         "",
    status:      "Applied",
  });
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit() {
    if (!form.company.trim() || !form.title.trim()) return;
    setSaving(true);
    await onAdd(form);   // push to Firebase (handled in App.jsx)
    setSaving(false);
    onClose();
  }

  return (
    // Click overlay to dismiss
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">Add Job Application</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Form */}
        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input
                className="form-input"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Google"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                className="form-input"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Engineer"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date Applied</label>
              <input
                className="form-input"
                type="date"
                name="dateApplied"
                value={form.dateApplied}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Initial Status</label>
              <select
                className="form-select"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Job URL (optional)</label>
            <input
              className="form-input"
              name="url"
              value={form.url}
              onChange={handleChange}
              placeholder="https://careers.company.com/..."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button
            className="btn-submit"
            onClick={handleSubmit}
            disabled={saving || !form.company.trim() || !form.title.trim()}
          >
            {saving ? "Saving…" : "Add Application"}
          </button>
        </div>
      </div>
    </div>
  );
}
