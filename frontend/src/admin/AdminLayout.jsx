// src/admin/AdminLayout.jsx
import React, { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const ok = localStorage.getItem("admin_auth") === "1";
    if (!ok) navigate("/", { replace: true });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("admin_auth");
    navigate("/", { replace: true });
  };

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-brand">Administration · Drivin And Chill</div>
        <button className="btn-danger admin-logout" onClick={logout}>
          ⎋ Déconnexion
        </button>
      </header>

      <div className="admin-body">
        <aside className="admin-sidebar">
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/reservations">Réservations</NavLink>
          <NavLink to="/admin/by-film">Par Film</NavLink>
          <NavLink to="/admin/films">Films</NavLink>
          <NavLink to="/admin/events">Événements</NavLink>
          <NavLink to="/admin/suggestions">Suggestions</NavLink>
          <NavLink to="/admin/schedule">Horaires</NavLink>
          <NavLink to="/admin/scanner">Scanner QR</NavLink>
          <NavLink to="/admin/coupons">Codes Promo</NavLink>
          <NavLink to="/admin/partners">Partenaires</NavLink>
        </aside>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
