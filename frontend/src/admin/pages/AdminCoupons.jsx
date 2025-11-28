// src/admin/pages/AdminCoupons.jsx
import React from "react";

export default function AdminCoupons() {
  const rows = [
    { code: "REDUCTION20", type: "Réduction", value: "20%", used: "3/100", exp: "Aucune" },
    { code: "SNACKGRATUIT", type: "Avantages", value: "Boisson + Popcorn", used: "0/50", exp: "Aucune" },
    { code: "GRATUIT100", type: "Réduction", value: "100%", used: "12/50", exp: "Aucune" },
    { code: "EXHAUSTED100", type: "Réduction", value: "100%", used: "0/1", exp: "Aucune" },
  ];

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title-row">
          <div className="card-title">Gestion des Codes Promo</div>
          <button className="btn-primary">+ Nouveau Code Promo</button>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Code</th><th>Type</th><th>Valeur</th><th>Utilisation</th><th>Expiration</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.code}>
                <td>{r.code}</td>
                <td><span className="badge pill">{r.type}</span></td>
                <td>{r.value}</td>
                <td>{r.used}</td>
                <td>{r.exp}</td>
                <td><button className="btn-sm">✏️</button> <button className="btn-sm danger">🗑️</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
