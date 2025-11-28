import React, { useState } from "react";
import "./Reservation.css";
import logo from "../images/logo.png";

export default function Reservation() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  const today = new Date();

  const getDays = () => {
    const y = today.getFullYear();
    const m = today.getMonth();
    const total = new Date(y, m + 1, 0).getDate();

    return Array.from({ length: total }, (_, i) => {
      const d = i + 1;
      const dateObj = new Date(y, m, d);
      const past = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());

      return { day: d, isPast: past };
    });
  };

  const selectDay = (day) => {
    const m = today.getMonth() + 1;
    const y = today.getFullYear();
    setSelectedDate(`${day}/${m}/${y}`);
    setShowCalendar(false);
  };

  return (
    <div className="reservation-container">

      {/* HEADER */}
      <div className="reservation-header">
        <img src={logo} alt="logo" className="reservation-logo" />
        <h1 className="title-xl">Réservation</h1>
        <p className="reservation-subtitle">Complétez votre réservation</p>
      </div>

      {/* CARD */}
      <div className="card reservation-card">
        <h2 className="reservation-title">Informations de réservation</h2>

        {/* DATE BUTTON */}
        <label>Date de la séance *</label>
        <button
          className="btn-primary"
          onClick={() => setShowCalendar(true)}
        >
          📅 {selectedDate || "Choisir une date"}
        </button>

        {/* ------------------------ CALENDRIER ------------------------ */}
        {showCalendar && (
          <div className="calendar-overlay" onClick={() => setShowCalendar(false)}>
            <div className="calendar-popup" onClick={(e) => e.stopPropagation()}>
              <h3 className="calendar-title">Choisir une date</h3>

              {/* GRID 7xX */}
              <div className="calendar-grid">
                {["L","M","M","J","V","S","D"].map((d,i)=>(
                  <div key={i} className="calendar-weekday">{d}</div>
                ))}

                {getDays().map(({ day, isPast }) => (
                  <div
                    key={day}
                    className={`calendar-day ${isPast ? "day-disabled" : ""} ${
                      selectedDate.startsWith(day + "/") ? "selected-day" : ""
                    }`}
                    onClick={() => !isPast && selectDay(day)}
                  >
                    {day}
                  </div>
                ))}
              </div>

              <button className="btn-danger" onClick={() => setShowCalendar(false)}>
                Fermer
              </button>
            </div>
          </div>
        )}
        {/* -------------------------------------------------------------- */}

        {/* CRENEAU */}
        <label>Créneau horaire *</label>
        <select className="card input-field">
          <option>Choisir un créneau</option>
          <option>20h30</option>
          <option>23h00</option>
        </select>

        {/* RÈGLES */}
        <div className="card rules-box">
          <h3>⏱️ 🎟️ Règles de réservation</h3>
          <ul>
            <li>🔒 Fermeture 2h avant la séance</li>
            <li>📅 Vendredi – Samedi – Dimanche</li>
            <li>💶 Prix : 17€ par voiture</li>
            <li>🚗 Capacité variable</li>
          </ul>
        </div>

        {/* FORM */}
        <div className="form-group">
          <label>Prénom *</label>
          <input className="card input-field"/>

          <label>Nom *</label>
          <input className="card input-field"/>

          <label>Email *</label>
          <input className="card input-field"/>

          <label>Téléphone</label>
          <input className="card input-field"/>

          <label>Code promo</label>
          <input className="card input-field"/>

          <label>Méthode de paiement *</label>
          <select className="card input-field" required>
            <option value="">— Sélectionner une méthode —</option>
            <option value="cb">💳 Carte bancaire (CB)</option>
            <option value="stripe">🔐 Stripe sécurisé</option>
            <option value="paypal">🅿️ PayPal</option>
            <option value="apple">🍏 Apple Pay</option>
            <option value="lydia">💰 Lydia </option>
            <option value="autre"> Autre </option>
          </select>

        </div>

        {/* PRIX */}
        <div className="price-box">
          <h3>Prix par voiture : 17€</h3>
          <p>Peu importe le nombre de personnes</p>
          <p>🔒 Paiement sécurisé Stripe</p>
        </div>

        {/* BUTTONS */}
        <div className="buttons-row">
          <button className="btn-return" onClick={() => (window.location.href = "/")}>
            Retour
          </button>
          <button className="btn-danger">
            Payer 17€
          </button>
        </div>

      </div>
    </div>
  );
}
