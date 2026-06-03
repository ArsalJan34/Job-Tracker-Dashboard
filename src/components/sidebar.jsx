// src/components/Sidebar.jsx
import { useState } from "react";

export default function Sidebar({ open, onClose }) {
  const [toast, setToast] = useState("");

  const navItems = [
    { icon: "🗂️", label: "Kanban Board",    active: true,  built: true  },
    { icon: "📊", label: "Dashboard",        active: false, built: false },
    { icon: "📁", label: "All Applications", active: false, built: false },
    { icon: "⚙️", label: "Settings",         active: false, built: false },
  ];

  function handleClick(e, item) {
    e.preventDefault();
    if (!item.built) {
      setToast(`"${item.label}" coming soon!`);
      setTimeout(() => setToast(""), 2500);
    }
  }

  return (
    <>
      {/* Toast notification */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%",
          transform: "translateX(-50%)",
          background: "#1a1d2e", color: "#fff",
          padding: "10px 20px", borderRadius: 8,
          fontSize: 13, fontWeight: 600,
          boxShadow: "0 4px 20px rgba(0,0,0,.25)",
          zIndex: 999, whiteSpace: "nowrap",
          animation: "fadeIn .2s ease"
        }}>
          🚧 {toast}
        </div>
      )}

      <div
        className={`sidebar-overlay${open ? " open" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">💼</div>
          <div className="logo-text">Job<span>Track</span></div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-title">Menu</div>
          {navItems.map((item) => (
            <a
              key={item.label}
              className={`nav-item${item.active ? " active" : ""}`}
              href="#"
              onClick={(e) => handleClick(e, item)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {/* Show a badge on unbuilt pages */}
              {!item.built && (
                <span style={{
                  marginLeft: "auto", fontSize: 9, fontWeight: 700,
                  background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.4)",
                  padding: "2px 6px", borderRadius: 4, letterSpacing: ".5px"
                }}>
                  SOON
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>JobTrack v1.0<br />Powered by Firebase RTDB</p>
        </div>
      </aside>
    </>
  );
}
