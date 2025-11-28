// src/admin/pages/AdminSuggestions.jsx
import React from "react";

export default function AdminSuggestions() {
  const suggestions = Array.from({ length: 6 }).map((_, i) => ({
    title: ["Blade Runner 2049", "Dune"][i % 2],
    user: ["Marie Spectateur", "test User"][i % 2],
    date: "30 septembre 2025",
    status: "En attente",
    reason:
      i % 2
        ? "Visuels époustouflants parfaits pour une expérience drive-in immersive."
        : "",
    email: i % 2 ? "testuser@example.com" : "",
  }));

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title">Suggestions de Films</div>

        {suggestions.map((s, i) => (
          <div key={i} className="suggest-item">
            <div className="suggest-head">
              <div className="suggest-title">🎥 {s.title}</div>
              <span className="badge pending">{s.status}</span>
            </div>
            <div className="muted">
              Suggéré par <strong>{s.user}</strong> · Date : {s.date}
              {s.email ? ` · Email: ${s.email}` : ""}
            </div>
            {s.reason && <div className="suggest-reason">“{s.reason}”</div>}

            <div className="suggest-actions">
              <button className="btn-sm success">✔️</button>
              <button className="btn-sm danger">✖️</button>
              <button className="btn-sm">Gérer</button>
              <button className="btn-sm danger">🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
