import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';

// ==========================================================================
// VIEW SUB-COMPONENT 1: The Main Browse Catalog Feed View
// ==========================================================================
function BrowseFeed({ 
  movies, 
  watchlist, 
  onToggleWatchlist, 
  onSelectMovie, 
  selectedCategory, 
  setSelectedCategory,
  onNavigate 
}) {
  return (
    <div className="animate-fade-in">
      {/* Massive Cinematic Hero Showcase Panel */}
      <header className="hero-section">
        <div className="hero-vignette"></div>
        <div className="hero-body">
          <span className="badge-tag">🔥 FEATURED SHOWCASE</span>
          <h1 className="main-title">Interstellar</h1>
          <p className="main-description">
            A group of daring interstellar explorers venture through a massive wormhole in deep space to bypass cosmic boundaries and secure humanity's generational survival timeline.
          </p>
          <div className="action-buttons-row">
            <button className="btn-hero-play" onClick={() => onNavigate('booking', 'Interstellar')}>
              🎟️ Express Ticket Booking
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Rows Area */}
      <div className="catalog-wrapper">
        
        {/* Row Header with Category Filtering System Layout */}
        <div className="row-header-actions">
          <h2 className="row-title">
            {selectedCategory === "All" ? "Trending Now" : `${selectedCategory} Selection`}
          </h2>
          <div className="inline-filter-pills">
            {["All", "Sci-Fi", "Action", "Fantasy"].map(cat => (
              <button 
                key={cat} 
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* The Movie Grid Layout */}
        <div className="card-slider-grid">
          {movies.map((movie) => {
            const isBookmarked = watchlist.includes(movie.id);
            return (
              <div key={movie.id} className="item-card" onClick={() => onSelectMovie(movie)}>
                <div className="card-img-wrapper">
                  <img src={movie.img} alt={movie.title} loading="lazy" />
                  <div className="card-hover-overlay"></div>
                </div>
                
                <button 
                  className={`watchlist-quick-btn ${isBookmarked ? 'saved' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation(); // Block opening the modal pop-up window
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
          })}
        </div>
      </div>
    </div>
  );
}

// ==========================================================================
// VIEW SUB-COMPONENT 2: Dedicated Ticket Request Form View
// ==========================================================================
function BookingCheckout({ activeMovie, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [seats, setSeats] = useState(1);
  const [showtime, setShowtime] = useState("07:00 PM (IMAX 3D)");
  const [summary, setSummary] = useState(null);

  const TICKET_PRICE = 12;

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents web browser window reload
    setSummary({ name, email, seats, showtime, total: seats * TICKET_PRICE });
  };

  return (
    <div className="catalog-wrapper animate-fade-in" style={{ marginTop: '110px' }}>
      <button className="btn-secondary-back" onClick={() => onNavigate('browse')}>
        ← Back to Browse Catalog
      </button>

      <div className="booking-inner-card" style={{ margin: '20px auto' }}>
        <h3>Complete Ticket Manifest for <span className="highlight">{activeMovie}</span></h3>
        
        <form onSubmit={handleSubmit}>
          <div className="react-input-group">
            <label>Passenger Full Name</label>
            <input 
              type="text" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Yashwanth Krishna" 
            />
          </div>

          <div className="react-input-group">
            <label>Confirmation Email Link</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="yashwanth@example.com" 
            />
          </div>

          <div className="form-row-split">
            <div className="react-input-group">
              <label>Select Showtime</label>
              <select value={showtime} onChange={(e) => { setShowtime(e.target.value); setSummary(null); }}>
                <option value="03:00 PM (Standard)">03:00 PM (Standard)</option>
                <option value="07:00 PM (IMAX 3D)">07:00 PM (IMAX 3D)</option>
                <option value="10:30 PM (Dolby Cinema)">10:30 PM (Dolby Cinema)</option>
              </select>
            </div>

            <div className="react-input-group">
              <label>Seats ({seats})</label>
              <input 
                type="number" 
                min="1" 
                max="10" 
                value={seats} 
                onChange={(e) => { setSeats(parseInt(e.target.value) || 1); setSummary(null); }} 
              />
            </div>
          </div>

          <div className="running-total-row">
            <span>Price per seat ticket: $12.00</span>
            <strong>Live Cost Evaluation: ${seats * TICKET_PRICE}.00</strong>
          </div>

          <button type="submit" className="btn-reserve-submit">Generate Entry Gate Pass</button>
        </form>

        {summary && (
          <div className="react-receipt-display animate-fade-in">
            <h4>✔️ Boarding Pass Generated Fluidly</h4>
            <p>Passenger: <strong>{summary.name}</strong></p>
            <p>Manifest Email: <strong>{summary.email}</strong></p>
            <p>Session Allotment: <strong>{summary.showtime}</strong></p>
            <p>Allocated Seats: <strong>{summary.seats} Reserved Slots</strong></p>
            <hr style={{ borderColor: '#333', margin: '10px 0' }} />
            <p className="final-price">Invoice Charged: ${summary.total}.00</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================================================
// 3. MAIN CONTROLLER CONTAINER ENGINE: The Global Router & Data Hub
// ==========================================================================
function App() {
  // --- GLOBAL STATE ROUTER ---
  const [currentView, setCurrentView] = useState('browse'); // 'browse' route or 'booking' route
  const [activeMovieTarget, setActiveMovieTarget] = useState('Interstellar');
  
  // --- APPLICATION DATA CORE ---
  const [watchlist, setWatchlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [focusedMovieModal, setFocusedMovieModal] = useState(null);

  const masterCatalogData = [
    { id: 1, category: "Sci-Fi", title: "Inception", match: "98%", rating: "PG-13", year: "2010", tags: "Sci-Fi · Mind-Bending", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt", synopsis: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a mind.", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80" },
    { id: 2, category: "Action", title: "The Dark Knight", match: "97%", rating: "PG-13", year: "2008", tags: "Action · Gritty · Crime", cast: "Christian Bale, Heath Ledger", synopsis: "When the menace known as the Joker wreaks chaos on Gotham, Batman must accept one of the greatest psychological tests of his life.", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80" },
    { id: 3, category: "Sci-Fi", title: "Avatar: The Way of Water", match: "94%", rating: "PG-13", year: "2022", tags: "Sci-Fi · Epic Animation", cast: "Sam Worthington, Zoe Saldana", synopsis: "Jake Sully lives with his newfound family on Pandora. Once a familiar threat returns, Jake must work with Neytiri to defend their world.", img: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800&auto=format&fit=crop&q=80" },
    { id: 4, category: "Fantasy", title: "The Lord of the Rings", match: "96%", rating: "PG-13", year: "2001", tags: "Fantasy · Mythic Masterpiece", cast: "Elijah Wood, Ian McKellen", synopsis: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth.", img: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&auto=format&fit=crop&q=80" }
  ];

  const handleToggleWatchlist = (id) => {
    setWatchlist(watchlist.includes(id) ? watchlist.filter(i => i !== id) : [...watchlist, id]);
  };

  const handleNavigationChange = (targetView, selectedMovieTitle = 'Interstellar') => {
    setActiveMovieTarget(selectedMovieTitle);
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredMovies = selectedCategory === "All" 
    ? masterCatalogData 
    : masterCatalogData.filter(m => m.category === selectedCategory);

  return (
    <div className="netflix-app">
      {/* Global Translucent Fixed Navigation Bar Header */}
      <nav className="nav-header">
        <div className="brand-header-left">
          <div className="brand-logo" onClick={() => setCurrentView('browse')}>🎬 CineMatch Core</div>
          <div className="nav-links-navigation">
            <span className={currentView === 'browse' ? 'active' : ''} onClick={() => setCurrentView('browse')}>Browse Feed</span>
            <span className={currentView === 'booking' ? 'active' : ''} onClick={() => handleNavigationChange('booking', activeMovieTarget)}>Book Seats</span>
          </div>
        </div>
        <div className="profile-zone">
          <div className="watchlist-counter-badge">🔖 Saved Rows: <strong>{watchlist.length}</strong></div>
          <img src={reactLogo} className="logo-spin" alt="React" width="22" />
        </div>
      </nav>

      {/* DYNAMIC VIRTUAL ROUTING INJECTION MATRIX */}
      {currentView === 'browse' ? (
        <BrowseFeed 
          movies={filteredMovies}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onSelectMovie={setFocusedMovieModal}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onNavigate={handleNavigationChange}
        />
      ) : (
        <BookingCheckout 
          activeMovie={activeMovieTarget}
          onNavigate={handleNavigationChange}
        />
      )}

      {/* Global Overlaid Modal Frame */}
      {focusedMovieModal && (
        <div className="modal-backdrop animate-fade-in" onClick={() => setFocusedMovieModal(null)}>
          <div className="modal-view-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setFocusedMovieModal(null)}>×</button>
            <div className="modal-hero-banner" style={{ backgroundImage: `url(${focusedMovieModal.img})` }}>
              <div className="modal-banner-vignette"></div>
              <div className="modal-hero-title-block">
                <h2>{focusedMovieModal.title}</h2>
                <p className="modal-match-meta">{focusedMovieModal.match} Match · {focusedMovieModal.year}</p>
              </div>
            </div>
            <div className="modal-details-body">
              <div className="details-left">
                <p className="synopsis-text">{focusedMovieModal.synopsis}</p>
                <div className="cast-row"><span>Cast:</span> {focusedMovieModal.cast}</div>
              </div>
              <div className="details-right">
                <button className="btn-modal-action-book" onClick={() => handleNavigationChange('booking', focusedMovieModal.title)}>
                  🎟️ Express Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer-credits">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '10px' }}>
          <img src={viteLogo} alt="Vite" width="16" />
          <img src={reactLogo} alt="React" width="16" />
        </div>
        <p>© 2026 CineMatch Hub Environment. Clean state architectures across view modules.</p>
      </footer>
    </div>
  );
}

export default App;