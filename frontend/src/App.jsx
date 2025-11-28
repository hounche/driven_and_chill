import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./App.css";
import logo from "./images/logo.png";

import SuggestMoviePopup from "./pages/SuggestMoviePopup";
import AdminLoginPopup from "./components/AdminLoginPopup";

export default function App() {
  const [showSuggest, setShowSuggest] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const navigate = useNavigate();

  return (
    <div>

      {/* ========================================
                  HERO SECTION
      ======================================== */}
      <section
        className="hero-bg"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/originals/02/a7/b0/02a7b00aa174e6bb2ea990e688f8059b.jpg')",
        }}
      >
        <div className="hero-content fade-in">
          <h1 className="title-xl glow">Drive-In & Chill</h1>
          <p className="subtitle">
            Le premier cinéma en plein air nouvelle génération
          </p>

          <div style={{ marginTop: "35px" }}>
            <button className="btn-primary hover-lift">
              Découvrir la programmation
            </button>
          </div>

          <div style={{ marginTop: "18px" }}>
            <Link to="/reservation">
              <button className="btn-danger hover-lift">
                Réserver une place 🎟️
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================
                  EXPÉRIENCE + AUCUN FILM
      ======================================== */}
      <section className="no-schedule fade-in">
        <div className="no-movie">
          <div className="no-movie-icon">🎞️</div>
          <h3>Aucun film programmé</h3>
          <p>La programmation de films sera bientôt disponible.</p>
        </div>

        <h2 className="drivein-title glow">L'expérience Drive-In</h2>

        <div className="drivein-features">
          <div className="feature-card hover-lift">
            <div className="feature-icon">📡</div>
            <h4>Son FM</h4>
            <p>Son diffusé via fréquence FM directement dans votre voiture.</p>
          </div>

          <div className="feature-card hover-lift">
            <div className="feature-icon">🍿</div>
            <h4>Snacking</h4>
            <p>Popcorn chaud & boissons fraîches disponibles sur place.</p>
          </div>

          <div className="feature-card hover-lift">
            <div className="feature-icon">📱</div>
            <h4>Commande QR</h4>
            <p>Commandez depuis votre voiture via un QR code dédié.</p>
          </div>

          <div className="feature-card hover-lift">
            <div className="feature-icon">💶</div>
            <h4>17€ par voiture</h4>
            <p>Peu importe le nombre de personnes dans la voiture.</p>
          </div>
        </div>
      </section>

      {/* ========================================
                  PRÉSENTATION
      ======================================== */}
      <section className="fade-in" style={{ padding: "80px 0" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 className="title-xl glow" style={{ fontSize: "2.8rem" }}>
            Une expérience unique
          </h2>
          <p style={{ opacity: 0.7, fontSize: "1.2rem" }}>
            Films, ambiance chill, food & lumière… vivez le cinéma autrement.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "35px",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            padding: "0 20px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <div className="card hover-lift float">
            <h3>🍿 Programmation variée</h3>
            <p>Une sélection de films mise à jour chaque semaine.</p>
          </div>

          <div className="card hover-lift float">
            <h3>🚗 Confort premium</h3>
            <p>Audio FM haute qualité directement dans votre voiture.</p>
          </div>

          <div className="card hover-lift float">
            <h3>🌃 Ambiance nocturne</h3>
            <p>Jeux de lumières & ambiance chill assurée.</p>
          </div>
        </div>
      </section>

      {/* ========================================
                  CRÉNEAUX
      ======================================== */}
      <section className="slots-section fade-in">
        <h2 className="title-xl glow slots-title">Nos créneaux</h2>

        <div className="slots-grid">
          <div className="slot-card slot-orange hover-lift">
            <div className="slot-icon">🕒</div>
            <h3>Première séance</h3>
            <p>Entrée : 20h30</p>
            <p>Diffusion : 20h45</p>
          </div>

          <div className="slot-card slot-purple hover-lift">
            <div className="slot-icon">🌙</div>
            <h3>Seconde séance</h3>
            <p>Entrée : 22h45</p>
            <p>Diffusion : 23h00</p>
          </div>
        </div>

        <p className="slots-info">
          Séances possibles <strong>tous les jours</strong>
        </p>

        <div className="reservation-box hover-lift">
          <h4 className="reservation-title">⏱️ 🎟️ Règle de réservation</h4>
          <p className="reservation-main">
            🔒 Réservations fermées <span>2h avant la séance</span>
          </p>
          <p className="reservation-note">💡 Tarif : 17€ par voiture.</p>
        </div>
      </section>

      {/* ========================================
                  INFORMATIONS
      ======================================== */}
      <section className="info-section fade-in">
        <div className="info-block">
          <div className="info-icon">📍</div>
          <h3>Notre adresse</h3>
          <p>Le Domaine de la garnison – Le Petit Juillac, Limoges</p>
        </div>

        <div className="info-block alt-bg">
          <div className="info-icon">🌧️</div>
          <h3>Politique météo</h3>
          <p>
            Les séances sont maintenues sauf météo dangereuse.  
            En cas de problème, un email sera envoyé.
          </p>
        </div>

        <div className="info-block insta-bg">
          <div className="info-icon insta-icon">📷</div>

          <h3>Une question ? Contactez-nous</h3>
          <p>Réponse rapide via Instagram.</p>

          <a
            href="https://instagram.com/drivinnchill"
            className="insta-button hover-lift"
            target="_blank"
          >
            💬 Contacter @drivinnchill
          </a>

          <p className="insta-small">Cliquez pour ouvrir la conversation.</p>
        </div>
      </section>

      {/* ========================================
             SECTION FINALE : AVANTURE
      ======================================== */}
      <section className="adventure-section fade-in">
        <h2 className="adventure-title">Prêt pour l'aventure ?</h2>

        <p className="adventure-sub">
          Réservez maintenant votre soirée cinéma drive-in !
        </p>

        <Link to="/reservation">
          <button className="btn-danger hover-lift">
            Réserver maintenant 🎟️
          </button>
        </Link>
      </section>

      {/* ========================================
                        FOOTER
      ======================================== */}
        <footer className="footer-advanced fade-in">
          <div className="footer-grid">

            {/* --- Col 1 : Logo --- */}
            <div className="footer-col">
              <img src={logo} alt="logo" className="footer-logo" />
              <h3 className="footer-name">Drivin And Chill</h3>
              <p className="footer-desc">Cinéma drive-in unique à Limoges</p>
            </div>

            {/* --- Col 2 : Contact --- */}
            <div className="footer-col">
              <h4 className="footer-heading">Contact</h4>
              <p>📍 Le Petit Juillac, Limoges</p>
              <p>📧 <a href="mailto:semih.adresse@gmail.com">semih.adresse@gmail.com</a></p>
              <p>📸 <a href="https://instagram.com/drivinnchill">@drivinnchill</a></p>
            </div>

            {/* --- Col 3 : Services --- */}
            <div className="footer-col">
              <h4 className="footer-heading">Services</h4>

              <p><Link to="/films-populaires">🏆 Films Populaires</Link></p>

              <p>
                💡
                <a
                  href="#"
                  className="footer-link-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowSuggest(true);
                  }}
                >
                  Suggérer un film
                </a>
              </p>

              <p><Link to="/partenaires">Espace Partenaire</Link></p>

              <p>
                🔐{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowAdminLogin(true);
                  }}
                >
                  Administration
                </a>
              </p>
            </div>

            {/* --- Col 4 : Légal --- */}
            <div className="footer-col">
              <h4 className="footer-heading">Légal</h4>
              <p><Link to="/mentions-legales">Mentions Légales</Link></p>
              <p><Link to="/conditions-generales">Conditions Générales</Link></p>
            </div>

          </div>

          <div className="footer-bottom">
            © 2025 Drivin And Chill – Ozturk Semih.
          </div>
        </footer>


      {/* ========================================
                   POPUP : SUGGESTION
      ======================================== */}
      {showSuggest && (
        <SuggestMoviePopup onClose={() => setShowSuggest(false)} />
      )}

      {/* ========================================
                   POPUP : ADMIN LOGIN
      ======================================== */}
      {showAdminLogin && (
        <AdminLoginPopup
          onClose={() => setShowAdminLogin(false)}
          onSuccess={() => {
            setShowAdminLogin(false);
            navigate("/admin/dashboard");
          }}
        />
      )}

    </div>
  );
}
