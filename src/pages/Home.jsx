import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">Interstellar Travel Agency</div>
          <h1 className="hero-title">
            Explore the Cosmos with <span>Aether Voyage</span>
          </h1>
          <p className="hero-desc">
            Embark on the ultimate journey. Experience luxury orbital cruises, deep-space exploration, and custom-tailored voyages across the solar system.
          </p>
          <div className="hero-actions">
            <Link to="/destinations" className="btn btn-primary">
              Book a Voyage ⚡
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

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">
          Why Choose <span>Our Voyages</span>?
        </h2>
        <div className="features-grid">
          <div className="glass-card feature-card">
            <div className="feature-icon">🚀</div>
            <h3 className="feature-title">Quantum Fleet</h3>
            <p className="feature-desc">
              Fly in state-of-the-art spacecraft equipped with custom gravity chambers and quantum propulsion drives.
            </p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon">🛡️</div>
            <h3 className="feature-title">Absolute Safety</h3>
            <p className="feature-desc">
              All voyages are shielded with Grade-A atmospheric fields and monitored by real-time orbital navigation support.
            </p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon">🌌</div>
            <h3 className="feature-title">Unrivaled Views</h3>
            <p className="feature-desc">
              From the gas storms of Jupiter to the rings of Saturn, choose orbits designed for breathtaking vistas.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
