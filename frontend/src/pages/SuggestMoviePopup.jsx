import React, { useState } from "react";
import "./SuggestMoviePopup.css";

export default function SuggestMoviePopup({ onClose }) {
  const [film, setFilm] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");
  const [why, setWhy] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-container" onClick={(e) => e.stopPropagation()}>

        {/* Close button */}
        <button className="popup-close" onClick={onClose}>✕</button>

        <h2 className="popup-title">💡 Suggérer un film</h2>
        <p className="popup-subtitle">
          Partagez avec nous les films que vous aimeriez voir dans notre drive-in !
        </p>

        {/* Form */}
        <label>Titre du film *</label>
        <input
          className="popup-input"
          placeholder="Ex: Blade Runner 2049"
          value={film}
          onChange={(e) => setFilm(e.target.value)}
          required
        />

        <label>Réalisateur (optionnel)</label>
        <input
          className="popup-input"
          placeholder="Ex: Denis Villeneuve"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
        />

        <label>Année de sortie (optionnel)</label>
        <input
          className="popup-input"
          placeholder="Ex: 2017"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <label>Pourquoi ce film ? (optionnel)</label>
        <textarea
          className="popup-textarea"
          placeholder="Ex: Ce film a une bande sonore extraordinaire qui serait parfaite en drive-in…"
          maxLength="500"
          value={why}
          onChange={(e) => setWhy(e.target.value)}
        />
        <p className="popup-count">{why.length}/500 caractères</p>

        <label>Votre nom *</label>
        <input
          className="popup-input"
          placeholder="Ex: Marie Dubois"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email de contact (optionnel)</label>
        <input
          className="popup-input"
          placeholder="Ex: marie@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Info box */}
        <div className="popup-info">
          🔔 <strong>Bon à savoir :</strong> Notre équipe examine toutes les suggestions.
          Les films les plus demandés ont plus de chances d’être programmés !
        </div>

        {/* Buttons */}
        <div className="popup-buttons">
          <button className="popup-cancel" onClick={onClose}>Annuler</button>
          <button className="popup-submit">📩 Envoyer la suggestion</button>
        </div>
      </div>
    </div>
  );
}
