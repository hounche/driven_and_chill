// src/admin/pages/AdminPartners.jsx
import React from "react";

export default function AdminPartners() {
  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title">Demandes Partenaires</div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Entreprise</th><th>Contact</th><th>Email</th><th>Message</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="muted" colSpan={5}>
                Aucune demande pour le moment
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
