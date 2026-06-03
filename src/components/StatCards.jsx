// src/components/StatCards.jsx
// Dashboard row — 4 metric cards at the top of the page.

export default function StatCards({ jobs }) {
  // Count jobs per status bucket
  const total     = jobs.length;
  const interview = jobs.filter((j) => j.status === "Interview Scheduled").length;
  const rejected  = jobs.filter((j) => j.status === "Rejected").length;
  const offer     = jobs.filter((j) => j.status === "Offer Received").length;

  const stats = [
    { label: "Total Applied",        value: total,     icon: "📨", cls: "stat-blue"  },
    { label: "Interviews Scheduled", value: interview, icon: "💬", cls: "stat-amber" },
    { label: "Rejections",           value: rejected,  icon: "❌", cls: "stat-red"   },
    { label: "Offers Received",      value: offer,     icon: "🎁", cls: "stat-green" },
  ];

  return (
    <div className="stats-grid">
      {stats.map((s) => (
        <div key={s.label} className={`stat-card ${s.cls}`}>
          <div className="stat-icon-wrap">{s.icon}</div>
          <div className="stat-info">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
