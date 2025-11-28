import React from "react";
import "./MentionsLegales.css"; // si tu veux regrouper CGV + Mentions dans un même style

export default function MentionsLegales() {
  return (
    <div className="legal-container">

      {/* Bouton retour */}
      <button className="btn-return" onClick={() => window.location.href = "/"}>
        ← Retour
      </button>

      <h1 className="legal-title">Mentions Légales</h1>
      <p className="legal-subtitle">
        Informations légales concernant le site Drivin And Chill
      </p>

      {/* CARD : Éditeur */}
      <div className="legal-card">
        <h3 className="legal-card-title">🧑‍💼 Éditeur du Site</h3>

        <p><strong>Nom et prénom de l’éditeur :</strong> Ozturk Semih</p>
        <p><strong>Statut :</strong> Auto-entrepreneur individuel</p>
        <p><strong>SIREN :</strong> 941 249 609</p>
        <p><strong>Nom commercial et officiel :</strong> Drivin And Chill</p>

        <p>
          <strong>Adresse mail professionnelle :</strong>{" "}
          <a href="mailto:drivinnchill.pro@gmail.com">
            drivinnchill.pro@gmail.com
          </a>
        </p>

        <p>
          <strong>Adresse :</strong> Le Domaine de la garnison — Le Petit Juillac, Limoges, France
        </p>
      </div>

      {/* CARD : Hébergement */}
      <div className="legal-card">
        <h3 className="legal-card-title">🌐 Hébergement</h3>
        <p>
          <strong>Hébergeur du site :</strong> Emergent Agent Services
        </p>
      </div>

      {/* CARD : Propriété intellectuelle */}
      <div className="legal-card">
        <h3 className="legal-card-title">📜 Propriété Intellectuelle</h3>
        <p>
          Le contenu du site Drivin And Chill est la propriété exclusive de son propriétaire,
          sauf indication contraire. Toute reproduction est interdite sans autorisation préalable.
        </p>
      </div>

      {/* CARD : Protection des données */}
      <div className="legal-card">
        <h3 className="legal-card-title">🔒 Protection des Données</h3>

        <p>
          Les données recueillies via le formulaire de contact ou de réservation sont uniquement
          utilisées pour la gestion des réservations et la communication liée à l’activité.
        </p>

        <p>
          Conformément à la loi "Informatique et Libertés", vous pouvez demander la suppression
          de vos données à tout moment en nous contactant :{" "}
          <a href="mailto:drivinnchill.pro@gmail.com">drivinnchill.pro@gmail.com</a>
        </p>
      </div>

      {/* CARD : Cookies */}
      <div className="legal-card">
        <h3 className="legal-card-title">🍪 Cookies</h3>
        <p>
          Ce site peut utiliser des cookies techniques nécessaires au fonctionnement.
          Aucun cookie de traçage publicitaire n'est utilisé sans votre consentement.
        </p>
      </div>

      {/* Footer update */}
      <p className="legal-updated">
        Dernière mise à jour : 27/11/2025
      </p>
    </div>
  );
}
