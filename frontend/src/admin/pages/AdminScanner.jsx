// src/admin/pages/AdminScanner.jsx
import React from "react";

export default function AdminScanner() {
  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title">Scanner QR Code d’Entrée</div>
        <input
          className="card input-field"
          placeholder="Scannez le QR code ou tapez l’ID..."
        />
        <div style={{ textAlign: "right", marginTop: 10 }}>
          <button className="btn-primary">Valider</button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Instructions d’utilisation</div>
        <ol className="ol-steps">
          <li>Le client présente son QR code</li>
          <li>Scannez ou saisissez l’ID</li>
          <li>Vérifiez les informations</li>
          <li>Cliquez “Autoriser l’entrée”</li>
        </ol>
        <div className="muted">Statuts : Vert = Autorisé · Rouge = Refusé · Orange = Déjà entré</div>
      </div>
    </div>
  );
}
