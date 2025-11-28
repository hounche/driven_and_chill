import React, { useState } from "react";
import "./AdminLoginPopup.css";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPopup({ onClose }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (password === "admin_token_2024") {
      // Sauvegarde de l'auth
      localStorage.setItem("admin_auth", "1");

      // Fermer la popup
      onClose();

      // Redirection
      navigate("/admin/dashboard");  // 🔥 OBLIGATOIRE
    } else {
      setError("❌ Mot de passe incorrect");
    }
  };

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-popup" onClick={(e) => e.stopPropagation()}>

        <h2 className="admin-title">🔐 Accès Administrateur</h2>
        <p className="admin-sub">Veuillez entrer le mot de passe pour accéder au panneau d'administration.</p>

        <input
          type="password"
          placeholder="Mot de passe admin"
          className="admin-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-buttons">
          <button className="btn-grey" onClick={onClose}>Annuler</button>
          <button className="btn-primary" onClick={handleSubmit}>
            Continuer
          </button>
        </div>

      </div>
    </div>
  );
}
