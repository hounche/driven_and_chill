// src/admin/pages/AdminFilms.jsx
import React, { useState } from "react";

export default function AdminFilms() {
  const [films, setFilms] = useState([
    { title: "Le pôle express", info: "100 min · aventure · 2004" },
    { title: "Les Cinq Légendes", info: "97 min · aventure · 2012" },
    { title: "Santa et Cie", info: "92 min · comédie · 2017" },
    { title: "Love Actually", info: "130 min · comédie · 2003" },
    { title: "Mission : Noël", info: "97 min · animation · 2011" },
  ]);

  return (
    <div className="admin-page">
      <div className="card">
        <div className="card-title-row">
          <div className="card-title">Gestion des Films</div>
          <button className="btn-primary">+ Ajouter un Film</button>
        </div>
        <ul className="film-list">
          {films.map((f, i) => (
            <li key={i} className="film-item">
              <div>
                <div className="film-name">{f.title}</div>
                <div className="muted">{f.info}</div>
              </div>
              <div className="film-actions">
                <button className="btn-sm">✏️</button>
                <button className="btn-sm danger">🗑️</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <div className="card-title">Programmer un Film</div>

        <div className="grid-2">
          <div>
            <label>Film *</label>
            <select className="card input-field">
              <option>Choisir un film</option>
              {films.map((f, i) => (
                <option key={i}>{f.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Date *</label>
            <input className="card input-field" placeholder="jj/mm/aaaa" />
          </div>

          <div>
            <label>Heure d'entrée *</label>
            <input className="card input-field" placeholder="20h45" />
          </div>

          <div>
            <label>Heure début film *</label>
            <input className="card input-field" placeholder="21h00" />
          </div>

          <div>
            <label>Capacité *</label>
            <input className="card input-field" placeholder="25" />
          </div>
        </div>

        <div className="hint-box">
          <strong>⏱️ Créneaux suggérés :</strong>
          <div className="chips">
            <span className="chip">Entrée 18h30 → 19h00</span>
            <span className="chip">Standard 20h45 → 21h00</span>
            <span className="chip">2ème séance 21h00 → 21h15</span>
            <span className="chip">3ème séance 23h15 → 23h30</span>
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <button className="btn-danger">Programmer</button>
        </div>
      </div>
    </div>
  );
}
