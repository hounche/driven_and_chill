// src/admin/pages/AdminByFilm.jsx
import React from "react";

export default function AdminByFilm() {
  const blocks = [
    {
      title: "La famille addams",
      date: "samedi 01 novembre 2025 · 21h15",
      capacityText: "8/25 places",
      revenue: "136,00€",
      rows: [
        { name: "Sandra Roby", email: "famille.pezlo@...com", price: "17,00€", promo: "-", status: "Confirmé" },
        { name: "Noémie Vial", email: "nomimavi@...com", price: "17,00€", promo: "-", status: "Confirmé" },
      ],
    },
    {
      title: "Scream 5",
      date: "samedi 01 novembre 2025 · 23h45",
      capacityText: "14/25 places",
      revenue: "238,00€",
      rows: [
        { name: "Melanie Romain", email: "mel_romain@...fr", price: "17,00€", promo: "-", status: "Confirmé" },
      ],
    },
  ];

  return (
    <div className="admin-page">
      {blocks.map((b, idx) => (
        <div key={idx} className="card gradient">
          <div className="film-head">
            <div>
              <div className="film-title">🎬 {b.title}</div>
              <div className="muted">{b.date}</div>
            </div>
            <div className="film-meta">
              <div className="badge pill">{b.capacityText}</div>
              <div className="muted">€ {b.revenue}</div>
            </div>
          </div>

          <table className="admin-table compact">
            <thead>
              <tr>
                <th>Client</th><th>Email</th><th>Téléphone</th><th>Prix</th><th>Code Promo</th><th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.name}</td>
                  <td className="muted">{r.email}</td>
                  <td className="muted">-</td>
                  <td>{r.price}</td>
                  <td className="muted">{r.promo}</td>
                  <td><span className="badge success">Confirmé</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
