// src/admin/pages/AdminEvents.jsx
import React from "react";

export default function AdminEvents() {
  const list = [
    { title: "Événement Test 1er Octobre", type: "Spectacle", duration: "90 min", org: "Drive-in Chill", price: "9€" },
    { title: "Soirée Comedy Club Test", type: "Stand-up", duration: "90 min", org: "Test Organizer", price: "20€" },
  ];

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title-row">
          <div className="card-title">Gestion des Événements</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-primary">+ Nouvel Événement</button>
            <button className="btn-return">📅 Programmer Événement</button>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Titre</th><th>Type</th><th>Durée</th><th>Organisateur</th><th>Prix</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((e, i) => (
              <tr key={i}>
                <td>{e.title}</td>
                <td><span className="badge pill">{e.type}</span></td>
                <td>{e.duration}</td>
                <td className="muted">{e.org}</td>
                <td>{e.price}</td>
                <td><button className="btn-sm">✏️</button> <button className="btn-sm danger">🗑️</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title">Programmation des Événements</div>
        <div className="muted">Aucun événement programmé pour le moment</div>
      </div>
    </div>
  );
}
