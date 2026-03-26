const Home = ({ onGetStarted }) => {
  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="logo">BusReserve</div>
        <button className="nav-btn" onClick={onGetStarted}>Sign In</button>
      </nav>
      
      <header className="home-hero">
        <div className="hero-content">
          <h1>Travel the World with Comfort</h1>
          <p>Book your bus tickets in seconds. Secure, fast, and 100% reliable transportation for your next journey.</p>
          <div className="cta-group">
            <button className="primary-btn" onClick={onGetStarted}>Get Started Now</button>
            <button className="secondary-btn">Check Routes</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="/hero.png" alt="Bus Journey" />
        </div>
      </header>

      <section className="features">
        <div className="feature-card">
          <div className="icon">🛡️</div>
          <h3>Secure Payments</h3>
          <p>Safe and encrypted transactions for every booking.</p>
        </div>
        <div className="feature-card">
          <div className="icon">⚡</div>
          <h3>Instant Booking</h3>
          <p>Get your tickets immediately after payment.</p>
        </div>
        <div className="feature-card">
          <div className="icon">⭐</div>
          <h3>Premium Buses</h3>
          <p>Travel in luxury with our top-rated fleet.</p>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2026 BusReserve. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
