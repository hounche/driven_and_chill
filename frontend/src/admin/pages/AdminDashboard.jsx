// src/admin/pages/AdminDashboard.jsx
import React from "react";

export default function AdminDashboard() {
  const stats = {
    total: 98,
    paid: 75,
    occupancy: 77.8,
    revenue: 1275,
  };
  const byDay = [
    { day: "Vendredi", value: 22 },
    { day: "Samedi", value: 19 },
    { day: "Dimanche", value: 0 },
  ];
  const bySlot = [
    { slot: "1ère séance (21h15)", value: 34 },
    { slot: "2ème séance (23h45)", value: 41 },
  ];
  const recent = [
    { name: "Semih Ozturk", date: "1 nov. 2025", slot: "23h45", status: "En attente" },
    { name: "Clémence Morichon", date: "1 nov. 2025", slot: "21h15", status: "Payé" },
    { name: "Antoine BERNARD", date: "1 nov. 2025", slot: "21h15", status: "Payé" },
  ];

  return (
    <div className="admin-page">
      <div className="admin-grid-3">
        <div className="card stat-card">
          <div className="stat-title">Total Réservations</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-sub">+0 cette semaine</div>
        </div>
        <div className="card stat-card">
          <div className="stat-title">Taux d’Occupation</div>
          <div className="stat-value">{stats.occupancy}%</div>
          <div className="stat-sub">98 / 126 places</div>
        </div>
        <div className="card stat-card">
          <div className="stat-title">Revenus Total</div>
          <div className="stat-value">{stats.revenue}€</div>
          <div className="stat-sub">~182,16€ / jour</div>
        </div>
        <div className="card stat-card">
          <div className="stat-title">Réservations Payées</div>
          <div className="stat-value">{stats.paid}</div>
          <div className="stat-sub">22 en attente</div>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="card">
          <div className="card-title">Répartition par Jour</div>
          {byDay.map((d) => (
            <div key={d.day} className="bar-row">
              <span>{d.day}</span>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${d.value * 3}px` }} />
              </div>
              <span className="bar-value">{d.value}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">Répartition par Créneau</div>
          {bySlot.map((s) => (
            <div key={s.slot} className="bar-row">
              <span>{s.slot}</span>
              <div className="bar">
                <div className="bar-fill alt" style={{ width: `${s.value * 3}px` }} />
              </div>
              <span className="bar-value">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Réservations Récentes</div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Client</th><th>Date</th><th>Créneau</th><th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((r, i) => (
              <tr key={i}>
                <td>{r.name}</td>
                <td>{r.date}</td>
                <td>{r.slot}</td>
                <td>
                  <span className={`badge ${r.status === "Payé" ? "success" : "pending"}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card danger">
        <div className="card-title">⚠️ Zone de Réinitialisation</div>
        <p style={{ marginBottom: 10 }}>
          Cette action supprime définitivement toutes les données de test :
        </p>
        <ul className="bullets">
          <li>Réservations (payées & impayées)</li>
          <li>Demandes de partenariat</li>
          <li>Historique & statistiques</li>
        </ul>
        <div style={{ textAlign: "right" }}>
          <button className="btn-danger">Réinitialiser les données de test</button>
        </div>
      </div>
    </div>
  );
}
