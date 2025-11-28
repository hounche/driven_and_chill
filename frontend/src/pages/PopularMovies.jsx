import React, { useState, useEffect } from "react";
import "./PopularMovies.css";
import { Link } from "react-router-dom";

export default function PopularMovies() {

  // FILMS LOCAUX (sans description)
  const localMovies = [
    // 🎬 10 Films
    { id: 1, title: "Avengers", year: 2024, rating: 6.6, genre: "Action", poster: "https://image.tmdb.org/t/p/original/bOGkgRGdhrBYJSLpXaxhXVstddV.jpg" },
    { id: 2, title: "Interstellar", year: 2014, rating: 8.6, genre: "Science-Fiction", poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
    { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
    { id: 4, title: "Avatar", year: 2009, rating: 7.8, genre: "Fantastique", poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg" },
    { id: 5, title: "Joker", year: 2019, rating: 8.5, genre: "Drame", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
    { id: 6, title: "Fight Club", year: 1999, rating: 8.8, genre: "Drame", poster: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg" },
    //{ id: 7, title: "Zootopia 2", year: 2025, rating: 7.6, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/ugS5FVfCI3RV0ZwZtBV3HAVwS5I.jpg" },
    { id: 8, title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drame", poster: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg" },
    { id: 9, title: "Gladiator", year: 2000, rating: 8.5, genre: "Action", poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
    { id: 10, title: "Shutter Island", year: 2010, rating: 8.2, genre: "Thriller", poster: "https://image.tmdb.org/t/p/w500/kve20tXwUZpu4GUX8l6X7Z4jmL6.jpg" },

    // 🎨 10 Dessins animés
    { id: 11, title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg" },
    { id: 12, title: "Toy Story", year: 1995, rating: 8.3, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg" },
    //{ id: 13, title: "Up", year: 2009, rating: 8.2, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/7nXJz4vZc1XH0UoxU7U4G1Xk0f.jpg" },
    //{ id: 14, title: "Coco", year: 2017, rating: 8.4, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVks1Zy3ZZ6gCnm7ir.jpg" },
    //{ id: 15, title: "Moana", year: 2016, rating: 7.6, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/2Jd2gYdLkFJ0dQwZQpQfXyZqZ9F.jpg" },
    //{ id: 16, title: "Frozen", year: 2013, rating: 7.5, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/mbP7vZqzU4iRciqXcXwjkAIXazh.jpg" },
    //{ id: 17, title: "Frozen 2", year: 2019, rating: 6.8, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/qdfARIhgpgZOBmdOgIzZFg7nUuD.jpg" },
    //{ id: 18, title: "The Super Mario Bros Movie", year: 2023, rating: 7.1, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2K0N2pm.jpg" },
    //{ id: 19, title: "Finding Nemo", year: 2003, rating: 8.2, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY8wXcJQ2aaUo.jpg" },
    //{ id: 20, title: "Ratatouille", year: 2007, rating: 8.0, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/2nM2NRV8wt3n3VQqHbg7ceQWv2t.jpg" }
  ];

  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setMovies(localMovies);
      setLoading(false);
    }, 600);
  }, []);

  const filteredMovies = movies.filter((m) => {
    const matchQuery = m.title.toLowerCase().includes(query.toLowerCase());
    const matchGenre = genre === "" || m.genre === genre;
    return matchQuery && matchGenre;
  });

  return (
    <div className="movies-page fade-in">

      <h1 className="movies-title glow">🎬 Films Populaires</h1>
      <p className="movies-sub">Les films les mieux notés sélectionnés pour vous</p>

      {/* FILTRES */}
      <div className="movies-filters card">

        <div>
          <label>Rechercher un film</label>
          <input
            className="movies-input"
            placeholder="Ex : Joker, Inception..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div>
          <label>Filtrer par genre</label>
          <select
            className="movies-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">Tous les genres</option>
            <option value="Science-Fiction">Science-Fiction</option>
            <option value="Action">Action</option>
            <option value="Drame">Drame</option>
            <option value="Aventure">Aventure</option>
            <option value="Fantastique">Fantastique</option>
            <option value="Animation">Animation</option>
          </select>
        </div>

      </div>

      {loading && <div className="movies-loading">Chargement des films… 🍿</div>}

      {!loading && (
        <div className="movies-grid">
          {filteredMovies.map((m) => (
            <div key={m.id} className="movie-card hover-lift">
              
              <img src={m.poster} alt={m.title} className="movie-poster" />

              <h3 className="movie-title">{m.title}</h3>

              <p className="movie-meta">
                ⭐ {m.rating} • {m.year} • {m.genre}
              </p>

              <p className="movie-desc">🎬 Synopsis non disponible pour le moment.</p>

            </div>
          ))}
        </div>
      )}

      {/* BLOC LE SAVIEZ-VOUS ? */}
<div className="movies-info-card">
  <h3 className="movies-info-title">💡 Le saviez-vous ?</h3>

  <p className="movies-info-text">
    Cette liste présente les films les mieux notés de l'année, classés par note du public.
    Les notes sont basées sur les évaluations de millions de spectateurs dans le monde.
  </p>

  <p className="movies-info-update">Données mises à jour régulièrement</p>
</div>
        {/* BOUTON RETOUR ACCUEIL */}

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <Link to="/">
          <button className="btn-primary hover-lift">Retour à l'accueil</button>
        </Link>
      </div>

    </div>
  );
}
