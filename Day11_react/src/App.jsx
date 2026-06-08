import React from 'react';
import './App.css';

function App() {
  // Mock Data API arrays to inject more interface depth
  const trendingMovies = [
    { id: 1, title: "Cosmos Bound", match: "98% Match", tags: "Sci-Fi · Gritty", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&auto=format&fit=crop&q=60" },
    { id: 2, title: "The Chase", match: "95% Match", tags: "Action · Intense", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=60" },
    { id: 3, title: "Kingdom Rise", match: "92% Match", tags: "Fantasy · Epic", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=60" },
    { id: 4, title: "Midnight Out", match: "89% Match", tags: "Thriller · Suspense", img: "https://images.unsplash.com/photo-1478720143033-6a972678aa30?w=400&auto=format&fit=crop&q=60" }
  ];

  const actionMovies = [
    { id: 5, title: "Deep Grid", match: "94% Match", tags: "Cyberpunk · Tech", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=60" },
    { id: 6, title: "Neon Horizon", match: "91% Match", tags: "Action · Stylized", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&auto=format&fit=crop&q=60" },
    { id: 7, title: "The Speedster", match: "88% Match", tags: "Racing · High-Octane", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400&auto=format&fit=crop&q=60" },
    { id: 8, title: "Final Outpost", match: "86% Match", tags: "Sci-Fi · Survival", img: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&auto=format&fit=crop&q=60" }
  ];

  return (
    <div className="netflix-app">
      {/* Navigation Header */}
      <nav className="nav-header">
        <div className="brand-logo">🎬 CineMatch</div>
        <div className="nav-links">
          <span className="active">Home</span>
          <span>Movies</span>
          <span>New & Popular</span>
        </div>
        <div className="profile-zone">
          <div className="avatar-box">👤</div>
          <span className="user-name">Premium Member</span>
        </div>
      </nav>

      {/* Cinematic Showcase Hero */}
      <header className="hero-section">
        <div className="hero-vignette"></div>
        <div className="hero-body">
          <span className="badge-tag">⭐ GLOBAL CRITIC CHOICE</span>
          <h1 className="main-title">Interstellar</h1>
          <p className="main-description">
            A group of daring interstellar explorers cross paths with a massive wormhole in deep space to find a new home for the human collective civilization.
          </p>
          <div className="action-buttons">
            <button className="btn-primary">🎟️ Instant Booking</button>
            <button className="btn-secondary">ℹ️ Detail Metrics</button>
          </div>
        </div>
      </header>

      {/* Media Catalog Interface Content */}
      <main className="catalog-wrapper">
        
        {/* Row 1: Trending Slider Data Layout */}
        <section className="catalog-row">
          <h2 className="row-title">Trending Now</h2>
          <div className="card-slider-grid">
            {trendingMovies.map((movie) => (
              <div key={movie.id} className="item-card">
                <img src={movie.img} alt={movie.title} />
                <div className="item-meta">
                  <h4>{movie.title}</h4>
                  <span className="match-pct">{movie.match}</span>
                  <p className="meta-tags">{movie.tags}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Row 2: Action Category Grid Data Layout */}
        <section className="catalog-row">
          <h2 className="row-title">Action & Sci-Fi Classics</h2>
          <div className="card-slider-grid">
            {actionMovies.map((movie) => (
              <div key={movie.id} className="item-card">
                <img src={movie.img} alt={movie.title} />
                <div className="item-meta">
                  <h4>{movie.title}</h4>
                  <span className="match-pct">{movie.match}</span>
                  <p className="meta-tags">{movie.tags}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <footer className="footer-credits">
        <p>© 2026 CineMatch Streaming Workspace. Populated via Object Mapping Data Rows.</p>
      </footer>
    </div>
  );
}

export default App;