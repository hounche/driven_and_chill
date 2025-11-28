import React from "react";
import "./CGV.css";

export default function CGV() {
  return (
    <div className="cgv-container fade-in">

      {/* Bouton retour */}
      <button className="btn-return-cgv" onClick={() => (window.location.href = "/")}>
        ← Retour
      </button>

      {/* PAGE TITLE */}
      <h1 className="cgv-title">Conditions Générales de Vente</h1>
      <p className="cgv-subtitle">
        Conditions régissant l'achat de billets pour le cinéma drive-in
      </p>

      {/* ARTICLE CARDS */}
      <div className="cgv-card">
        <h2>Article 1 - Objet</h2>
        <p>
          Les présentes conditions générales de vente régissent la vente de billets d’entrée
          pour le cinéma drive-in <strong>“Drivin And Chill”</strong> situé au
          Domaine de la garnison à Le Petit Juillac Limoges.
        </p>
      </div>

      <div className="cgv-card">
        <h2>Article 2 - Prix et Modalités de Paiement</h2>
        <ul>
          <li>Le prix du billet est de <strong>17€ par véhicule</strong>.</li>
          <li>Paiement accepté : carte bancaire, Apple Pay ou Lydia.</li>
          <li>La réservation est confirmée uniquement après validation du paiement.</li>
        </ul>
      </div>

      <div className="cgv-card">
        <h2>Article 3 - Séances et Horaires</h2>
        <ul>
          <li>Les séances peuvent avoir lieu tous les jours de la semaine.</li>
          <li>Deux créneaux : 21h15 (diffusion 21h30) et 23h45 (diffusion 00h00).</li>
          <li>Les clients doivent arriver 15 minutes avant le début de la séance.</li>
        </ul>
      </div>

      <div className="cgv-card">
        <h2>Article 4 - Conditions Météorologiques</h2>
        <p>
          En cas de pluie, le film est diffusé tant que la sécurité le permet. Le son 
          provenant des véhicules permet d’assurer une expérience correcte même avec 
          les essuie-glaces.
        </p>
        <p>
          En cas de météo très problématique, les clients seront prévenus par mail.
        </p>
      </div>

      <div className="cgv-card">
        <h2>Article 5 - Annulation et Remboursement</h2>
        <ul>
          <li>Les réservations peuvent être annulées jusqu’à <strong>8h avant la séance</strong>.</li>
          <li>En cas d’annulation du fait de l’organisateur (météo grave), remboursement intégral.</li>
          <li>Aucun remboursement en cas de non-présentation.</li>
        </ul>
      </div>

      <div className="cgv-card">
        <h2>Article 6 - Responsabilité</h2>
        <p>
          Drivin And Chill décline toute responsabilité en cas de vol, dégradation ou 
          accident concernant les véhicules présents sur le site.
        </p>
      </div>

      <div className="cgv-card">
        <h2>Article 7 - Droit Applicable</h2>
        <p>
          Les présentes CGV sont soumises au droit français. Tout litige sera 
          de la compétence des tribunaux de Limoges.
        </p>
      </div>

      {/* Footer date */}
      <p className="cgv-footer">
        Dernière mise à jour : 27/11/2025
      </p>

    </div>
  );
}
