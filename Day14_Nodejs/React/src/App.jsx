import React, { useState, useEffect } from 'react';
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
  // Apply the active dashboard filtering mechanism
  const filteredMovies = selectedCategory === "All" 
    ? movies 
    : movies.filter(m => m.category === selectedCategory);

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
          {filteredMovies.map((movie) => {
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
        
        {filteredMovies.length === 0 && (
          <p className="empty-catalog-fallback">No movies found inside this specific category filter.</p>
        )}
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    const payload = {
      movie: activeMovie,
      name: name,
      email: email,
      seats: seats,
      showtime: showtime
    };

    // Day 14: Send the user data directly over the network to the server port
    fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSummary(data.savedRecord || { ...payload, total: seats * 12 });
        }
        setIsSubmitting(false);
      })
      .catch((err) => {
        console.error("Error communicating ticket payload to backend:", err);
        setIsSubmitting(false);
      });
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
            <strong>Live Cost Evaluation: ${seats * 12}.00</strong>
          </div>

          <button type="submit" className="btn-reserve-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Processing Entry Token...' : 'Generate Entry Gate Pass'}
          </button>
        </form>

        {summary && (
          <div className="react-receipt-display animate-fade-in">
            <h4>✔️ Boarding Pass Confirmed & Logged on Server!</h4>
            <p>Passenger: <strong>{summary.name}</strong></p>
            <p>Manifest Email: <strong>{summary.email}</strong></p>
            <p>Session Allotment: <strong>{summary.showtime}</strong></p>
            <p>Allocated Seats: <strong>{summary.seats} Reserved Slots</strong></p>
            <hr style={{ borderColor: '#333', margin: '10px 0' }} />
            <p className="final-price">Invoice Charged: ${summary.total || summary.totalPrice}.00</p>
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
  const [currentView, setCurrentView] = useState('browse'); 
  const [activeMovieTarget, setActiveMovieTarget] = useState('Interstellar');
  
  // App context collections now sourced externally from Node Server
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [focusedMovieModal, setFocusedMovieModal] = useState(null);

  // Day 14 Asynchronous Connection side-effect hook
  useEffect(() => {
    fetch('http://localhost:5000/api/movies')
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error("Error fetching dynamic catalog matrix from port 5000:", err));
  }, []);

  const handleToggleWatchlist = (id) => {
    setWatchlist(watchlist.includes(id) ? watchlist.filter(i => i !== id) : [...watchlist, id]);
  };

  const handleNavigationChange = (targetView, selectedMovieTitle = 'Interstellar') => {
    setActiveMovieTarget(selectedMovieTitle);
    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          movies={movies}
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