// src/index.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Reservation from "./pages/Reservation";

// Pages publiques manquantes !
import PopularMovies from "./pages/PopularMovies";
import Partner from "./pages/Partner";
import MentionsLegales from "./pages/MentionsLegales";
import CGV from "./pages/CGV";

// Admin layout + pages
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminReservations from "./admin/pages/AdminReservations";
import AdminByFilm from "./admin/pages/AdminByFilm";
import AdminFilms from "./admin/pages/AdminFilms";
import AdminEvents from "./admin/pages/AdminEvents";
import AdminSuggestions from "./admin/pages/AdminSuggestions";
import AdminSchedule from "./admin/pages/AdminSchedule";
import AdminScanner from "./admin/pages/AdminScanner";
import AdminCoupons from "./admin/pages/AdminCoupons";
import AdminPartners from "./admin/pages/AdminPartners";

import "./index.css";
import "./App.css";
import "./admin/admin.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>

        {/* ---------- PUBLIC ---------- */}
        <Route path="/" element={<App />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/films-populaires" element={<PopularMovies />} />
        <Route path="/partenaires" element={<Partner />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/conditions-generales" element={<CGV />} />

        {/* ---------- ADMIN ---------- */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="reservations" element={<AdminReservations />} />
          <Route path="by-film" element={<AdminByFilm />} />
          <Route path="films" element={<AdminFilms />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="suggestions" element={<AdminSuggestions />} />
          <Route path="schedule" element={<AdminSchedule />} />
          <Route path="scanner" element={<AdminScanner />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="partners" element={<AdminPartners />} />
        </Route>

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
