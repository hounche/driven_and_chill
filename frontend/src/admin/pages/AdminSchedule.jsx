// src/admin/pages/AdminSchedule.jsx
import React from "react";

export default function AdminSchedule() {
  return (
    <div className="admin-page">
      <div className="card gradient">
        <div className="card-title">Horaires actuels en ligne :</div>
        <div className="schedule-current">
          <div>
            <div className="muted">✔ Première séance</div>
            <div>Entrée : 20h30 · Début du film : 20h45</div>
          </div>
          <div>
            <div className="muted">✔ Deuxième séance</div>
            <div>Entrée : 22h45 · Début du film : 23h00</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="grid-2">
          <div>
            <label>Entrée (1ère)</label>
            <input className="card input-field" placeholder="20h30" />
          </div>
          <div>
            <label>Début film (1ère)</label>
            <input className="card input-field" placeholder="20h45" />
          </div>
          <div>
            <label>Entrée (2ème)</label>
            <input className="card input-field" placeholder="22h45" />
          </div>
          <div>
            <label>Début film (2ème)</label>
            <input className="card input-field" placeholder="23h00" />
          </div>
        </div>

        <div className="info-box">
          <strong>ℹ️ Information importante :</strong>
          <ul className="bullets">
            <li>Mise à jour sur tout le site (accueil, réservations, emails).</li>
            <li>Laissez un délai entre entrée et début du film.</li>
            <li>Changements immédiats après sauvegarde.</li>
          </ul>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button className="btn-return">Réinitialiser</button>
          <button className="btn-primary">💾 Sauvegarder les horaires</button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Test d’Email</div>
        <div style={{ display: "flex", gap: 10 }}>
          <input className="card input-field" placeholder="test@example.com" />
          <button className="btn-return">Tester l’envoi email</button>
        </div>

        <div className="info-box" style={{ marginTop: 15 }}>
          <strong>⚙️ Configuration Email</strong>
          <ul className="bullets">
            <li>Mode dev : emails simulés dans les logs.</li>
            <li>Utilisez EMAIL_USERNAME / EMAIL_PASSWORD dans .env pour activer.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
