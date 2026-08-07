import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">Weekender Escapes</div>
          <h1 className="hero-title">
            Find your next <span>quiet getaway</span>
          </h1>
          <p className="hero-desc">
            Discover cozy lodges, lakeside cabins, and hidden retreats curated
            for slow mornings, fresh air, and unforgettable views.
          </p>
          <div className="hero-actions">
            <Link to="/destinations" className="btn btn-primary">
              Browse Stays 🌲
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="globe-container">
            <div className="globe-ring"></div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">
          Why Travelers <span>Love Us</span>
        </h2>
        <div className="features-grid">
          <div className="glass-card feature-card">
            <div className="feature-icon">🧭</div>
            <h3 className="feature-title">Local Insight</h3>
            <p className="feature-desc">
              Every stay is chosen for charm, comfort, and easy access to nearby
              trails, cafés, and waterfront views.
            </p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon">🛏️</div>
            <h3 className="feature-title">Cozy Comfort</h3>
            <p className="feature-desc">
              Expect thoughtful details, warm interiors, and unforgettable
              settings that feel like a true reset.
            </p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon">🌅</div>
            <h3 className="feature-title">Seasonal Picks</h3>
            <p className="feature-desc">
              From late-summer lakefronts to snowy cabin weekends, we match each
              trip to the season that fits best.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
