import React from "react";
import { Link } from "react-router-dom";
import "./Partner.css";

export default function Partner() {
  return (
    <div className="partner-container fade-in">

      {/* ===== TITLE ===== */}
      <h1 className="partner-title">Espace Partenaire</h1>
      <p className="partner-subtitle">
        Proposez votre publicité au cinéma drive-in Drivin And Chill
      </p>

      {/* ===== CARD ===== */}
      <div className="partner-card card">
        <h2 className="partner-section-title">📢 Demande de Partenariat Publicitaire</h2>
        <p className="partner-intro">
          Remplissez ce formulaire pour nous proposer un partenariat publicitaire.
          Nous étudierons votre demande et vous contacterons rapidement.
        </p>

        {/* === FORM START === */}
        <form className="partner-form">

          <div className="form-row">
            <div className="form-group">
              <label>📛 Nom de l’entreprise *</label>
              <input type="text" className="card input-field" required placeholder="Votre entreprise" />
            </div>

            <div className="form-group">
              <label>👤 Nom du contact *</label>
              <input type="text" className="card input-field" required placeholder="Votre nom et prénom" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>📧 Email professionnel *</label>
              <input type="email" className="card input-field" required placeholder="adresse@mail.com" />
            </div>

            <div className="form-group">
              <label>📞 Téléphone (optionnel)</label>
              <input type="text" className="card input-field" placeholder="06 12 34 56 78" />
            </div>
          </div>

          <div className="form-group">
            <label>📝 Votre proposition *</label>
            <textarea
              className="card input-field textarea"
              required
              placeholder="Décrivez votre proposition publicitaire : type de publicité souhaitée, budget estimé, objectifs, durée..."
            ></textarea>
          </div>

          {/* ===== INFO BOX ===== */}
          <div className="partner-info-box">
            <h3>📌 Opportunités publicitaires disponibles :</h3>
            <ul>
              <li>• Affichage sur écran avant/pendant les séances</li>
              <li>• Stands de produits dans l’espace snacking</li>
              <li>• Partenariats pour événements spéciaux</li>
              <li>• Publicité sur notre site web et réseaux sociaux</li>
              <li>• Sponsoring de séances thématiques</li>
            </ul>

            <p className="partner-contact">
              📩 Contact direct : <a href="mailto:drivinnchill.pro@gmail.com">drivinnchill.pro@gmail.com</a>
            </p>
            <p className="partner-legal">
              Vos données seront uniquement utilisées pour traiter votre demande de partenariat.
            </p>
          </div>

          {/* ===== BUTTONS ===== */}
            <div className="partner-buttons">
                <Link to="/">
                    <button type="button" className="btn-return">
                    Retour à l'accueil
                    </button>
                </Link>

                <button type="submit" className="btn-submit">
                    Envoyer la demande
                </button>
            </div>

        </form>
      </div>
    </div>
  );
}
