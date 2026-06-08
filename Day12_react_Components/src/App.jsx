import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';

// ==========================================================================
// 1. CHILD COMPONENT: MovieCard (Receives interactive handler methods)
// ==========================================================================
function MovieCard({ movie, onSelect, onToggleWatchlist, isBookmarked }) {
  return (
    <div className="item-card" onClick={() => onSelect(movie)}>
      <div className="card-img-wrapper">
        <img src={movie.img} alt={movie.title} loading="lazy" />
        <div className="card-hover-overlay"></div>
      </div>
      
      {/* Watchlist Quick-Action Badge Container */}
      <button 
        className={`watchlist-quick-btn ${isBookmarked ? 'saved' : ''}`}
        onClick={(e) => {
          e.stopPropagation(); // Stops parent container click triggers
          onToggleWatchlist(movie.id);
        }}
      >
        {isBookmarked ? '✓ In List' : '＋ My List'}
      </button>

      <div className="item-meta">
        <div className="card-header-line">
          <h4>{movie.title}</h4>
          <span className="rating-pill">{movie.rating}</span>
        </div>
        <span className="match-pct">{movie.match} Match</span>
        <p className="meta-tags">{movie.tags}</p>
      </div>
    </div>
  );
}

// ==========================================================================
// 2. MODAL LIGHTBOX OVERLAY COMPONENT
// ==========================================================================
function MovieDetailModal({ movie, onClose, onQuickBook }) {
  if (!movie) return null;

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-view-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose}>×</button>
        
        <div className="modal-hero-banner" style={{ backgroundImage: `url(${movie.img})` }}>
          <div className="modal-banner-vignette"></div>
          <div className="modal-hero-title-block">
            <h2>{movie.title}</h2>
            <p className="modal-match-meta">{movie.match} Match · {movie.year} · {movie.rating}</p>
          </div>
        </div>

        <div className="modal-details-body">
          <div className="details-left">
            <p className="synopsis-text">{movie.synopsis}</p>
            <div className="cast-row"><span>Cast:</span> {movie.cast}</div>
          </div>
          <div className="details-right">
            <button className="btn-modal-action-book" onClick={() => { onQuickBook(movie.title); onClose(); }}>
              🎟️ Express Booking Pass
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================================================
// 3. MAIN APPLICATION SUPER ENGINE
// ==========================================================================
function App() {
  // --- STATE HOOK MATRIX ---
  const [ticketCount, setTicketCount] = useState(1);
  const [showtime, setShowtime] = useState("07:00 PM (IMAX 3D)");
  const [activeMovieTarget, setActiveMovieTarget] = useState("Interstellar");
  const [isBooked, setIsBooked] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [watchlist, setWatchlist] = useState([]);
  const [focusedMovieModal, setFocusedMovieModal] = useState(null);

  const TICKET_PRICE = 12;

  // Master Movie Data Set Core Array Upgraded with Premium Cinematic Posters
  const masterCatalogData = [
    { 
      id: 1, 
      category: "Sci-Fi", 
      title: "Inception", 
      match: "98%", 
      rating: "PG-13", 
      year: "2010", 
      tags: "Sci-Fi · Mind-Bending", 
      cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", 
      synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgwOnfqLW2-EbN789Cp3uVx2Ay4BZ3k7J9FA&s" 
    },
    { 
      id: 2, 
      category: "Action", 
      title: "The Dark Knight", 
      match: "97%", 
      rating: "PG-13", 
      year: "2008", 
      tags: "Action · Gritty · Crime", 
      cast: "Christian Bale, Heath Ledger, Aaron Eckhart", 
      synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ekE6Hhz9gvIbiFSUPxt-FyAh4zXTXX0bjQ&s" 
    },
    { 
      id: 3, 
      category: "Sci-Fi", 
      title: "Avatar: The Way of Water", 
      match: "94%", 
      rating: "PG-13", 
      year: "2022", 
      tags: "Sci-Fi · Epic Animation", 
      cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver", 
      synopsis: "Jake Sully lives with his newfound family formed on the extraterrestrial moon of Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.", 
      img: "data:image/jpeg;base64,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" 
    },
    { 
      id: 4, 
      category: "Fantasy", 
      title: "The Lord of the Rings", 
      match: "96%", 
      rating: "PG-13", 
      year: "2001", 
      tags: "Fantasy · Mythic Masterpiece", 
      cast: "Elijah Wood, Ian McKellen, Orlando Bloom", 
      synopsis: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.", 
      img: "data:image/jpeg;base64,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" 
    }
  ];

  // Watchlist Toggle Logic Block
  const handleToggleWatchlist = (id) => {
    if (watchlist.includes(id)) {
      setWatchlist(watchlist.filter(item => item !== id));
    } else {
      setWatchlist([...watchlist, id]);
    }
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsBooked(true);
  };

  // Live Filtering Engine Evaluation
  const filteredCatalogMovies = selectedCategory === "All" 
    ? masterCatalogData 
    : masterCatalogData.filter(m => m.category === selectedCategory);

  return (
    <div className="netflix-app">
      
      {/* 1. Translucent Global Header Bar */}
      <nav className="nav-header">
        <div className="brand-header-left">
          <div className="brand-logo">🎬 CineMatch Plus</div>
          <div className="nav-filter-tabs">
            {["All", "Sci-Fi", "Action", "Fantasy"].map(cat => (
              <span 
                key={cat} 
                className={selectedCategory === cat ? 'active-tab' : ''} 
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
        <div className="profile-zone">
          <div className="watchlist-counter-badge">
            🔖 My List: <strong>{watchlist.length}</strong>
          </div>
          <img src={reactLogo} className="logo-spin" alt="React" width="22" />
        </div>
      </nav>

      {/* 2. Massive Cinematic Hero Showcase Panel */}
      <header className="hero-section">
        <div className="hero-vignette"></div>
        <div className="hero-body">
          <span className="badge-tag">🔥 FEATURED SHOWCASE</span>
          <h1 className="main-title">Interstellar</h1>
          <p className="main-description">
            A group of daring interstellar explorers venture through a massive wormhole in deep space to bypass cosmic boundaries and secure humanity's generational survival timeline.
          </p>
          <div className="action-buttons-row">
            <button className="btn-hero-play" onClick={() => { setActiveMovieTarget("Interstellar"); setIsBooked(false); }}>
              🎟️ Select for Booking
            </button>
          </div>
        </div>
      </header>

      {/* 3. Catalog Base Layout Matrix */}
      <main className="catalog-wrapper">
        
        {/* Dynamic Booking Core Module System Layout */}
        <section className="booking-control-center">
          <div className="booking-inner-card">
            <h3>Configure Workspace Pass for <span className="highlight">{activeMovieTarget}</span></h3>
            
            <form onSubmit={handleBookingSubmit}>
              <div className="react-input-group">
                <label>Select Showtime Slot</label>
                <select value={showtime} onChange={(e) => { setShowtime(e.target.value); setIsBooked(false); }}>
                  <option value="03:00 PM (Standard)">03:00 PM (Standard)</option>
                  <option value="07:00 PM (IMAX 3D)">07:00 PM (IMAX 3D)</option>
                  <option value="10:30 PM (Dolby Cinema)">10:30 PM (Dolby Cinema)</option>
                </select>
              </div>

              <div className="react-input-group">
                <label>Seats to Reserve ({ticketCount})</label>
                <input 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={ticketCount} 
                  onChange={(e) => { setTicketCount(parseInt(e.target.value) || 1); setIsBooked(false); }}
                />
              </div>

              <div className="running-total-row">
                <span>Price per unit ticket: $12.00</span>
                <strong>Live Total: ${ticketCount * TICKET_PRICE}.00</strong>
              </div>

              <button type="submit" className="btn-reserve-submit">Instantly Reserve via React Engine</button>
            </form>

            {isBooked && (
              <div className="react-receipt-display animate-fade-in">
                <h4>✔️ Transaction Complete: Entry Manifest Generated</h4>
                <p>Selected Title: <strong>{activeMovieTarget}</strong></p>
                <p>Allocated Showtime: <strong>{showtime}</strong></p>
                <p>Allocated Seats: <strong>{ticketCount} Box Tickets</strong></p>
                <hr style={{ borderColor: '#333', margin: '10px 0' }} />
                <p className="final-price">Charged Amount: ${ticketCount * TICKET_PRICE}.00</p>
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Mapping Rows Grid Component */}
        <section className="catalog-row">
          <h2 className="row-title">
            {selectedCategory === "All" ? "Trending Now" : `${selectedCategory} Results`}
          </h2>
          <div className="card-slider-grid">
            {filteredCatalogMovies.map((movie) => (
              <MovieCard 
                key={movie.id}
                movie={movie}
                isBookmarked={watchlist.includes(movie.id)}
                onSelect={setFocusedMovieModal}
                onToggleWatchlist={handleToggleWatchlist}
              />
            ))}
          </div>
          {filteredCatalogMovies.length === 0 && (
            <p className="empty-catalog-fallback">No movies found inside this specific category filter.</p>
          )}
        </section>

      </main>

      {/* 4. Overlay Lightbox Component Integration */}
      <MovieDetailModal 
        movie={focusedMovieModal}
        onClose={() => setFocusedMovieModal(null)}
        onQuickBook={(title) => { setActiveMovieTarget(title); setIsBooked(false); }}
      />

      <footer className="footer-credits">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '10px' }}>
          {/* <img src={viteLogo} alt="Vite" width="16" />
          <img src={reactLogo} alt="React" width="16" /> */}
        </div>
        <p>© 2026 CineMatch Global Ecosystem. Optimized with Props Callback Matrices & Conditional State Hooks.</p>
      </footer>
    </div>
  );
}

export default App;