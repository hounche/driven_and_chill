// src/admin/pages/AdminReservations.jsx
import React from "react";

export default function AdminReservations() {
  const rows = Array.from({ length: 14 }).map((_, i) => ({
    id: `rsv-${1000 + i}`,
    client: ["Cloé Blancher", "Adeline Vicente", "Anaïs Saulnier"][i % 3],
    email: ["isidoroetcloe@live.fr", "sireonenagros@hotmail.fr", "saulnieranais1709@gmail.com"][i % 3],
    date: ["29 oct. 2025", "30 oct. 2025", "1 nov. 2025"][i % 3],
    slot: ["21h15", "23h45", "01h30"][i % 3],
    status: ["Payé", "En attente"][i % 2]
  }));

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title">Gestion des Réservations</div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th><th>Client</th><th>Email</th><th>Date</th><th>Créneau</th><th>Statut</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="muted">{r.id}</td>
                <td>{r.client}</td>
                <td className="muted">{r.email}</td>
                <td>{r.date}</td>
                <td>{r.slot}</td>
                <td><span className={`badge ${r.status === "Payé" ? "success" : "pending"}`}>{r.status}</span></td>
                <td>
                  <button className="btn-sm">⚙️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
