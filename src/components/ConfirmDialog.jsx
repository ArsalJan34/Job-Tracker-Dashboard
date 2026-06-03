// src/components/ConfirmDialog.jsx
// Full-screen overlay asking the user to confirm before deleting a job card.

export default function ConfirmDialog({ company, onConfirm, onCancel }) {
  return (
    // Click backdrop to cancel
    <div className="confirm-overlay" onClick={onCancel}>
      <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">🗑️</div>
        <div className="confirm-title">Delete Application?</div>
        <div className="confirm-msg">
          This will permanently remove your application to{" "}
          <strong>{company}</strong>. This cannot be undone.
        </div>
        <div className="confirm-actions">
          <button className="btn-confirm-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-confirm-delete" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
