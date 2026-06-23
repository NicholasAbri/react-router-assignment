import { Link } from 'react-router-dom'

function About() {
  const stats = [
    { value: '24k+', label: 'Happy Voyagers' },
    { value: '100%', label: 'Safety Record' },
    { value: '18', label: 'Active Starships' },
    { value: '2142', label: 'Year Established' }
  ]

  const crew = [
    { name: 'Commander Sarah Chen', role: 'CEO & Founder', avatar: '👩‍🚀' },
    { name: 'Dr. Liam Thorne', role: 'Director of Navigation', avatar: '👨‍🚀' },
    { name: 'Aria Vance', role: 'Chief of Passenger Comfort', avatar: '👽' }
  ]

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <h1>About Aether Voyage</h1>
        <p className="hero-desc" style={{ margin: '0 auto 32px' }}>
          We are pioneers in premium space travel, bridging the gap between Earth and the stars.
        </p>
      </section>

      {/* Intro Grid */}
      <section className="about-intro-grid">
        <div className="glass-card" style={{ textAlign: 'left' }}>
          <h2 style={{ marginBottom: '16px', color: 'var(--text-bright)' }}>Our Stellar Mission</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
            Founded in 2142, Aether Voyage was built on a simple dream: to make the majestic vistas of our solar system accessible to humanity. What started as a single lunar transit fleet has grown into a premiere cruising line spanning from Venus out to Neptune.
          </p>
          <p style={{ color: 'var(--text-muted)' }}>
            We believe that exploration shouldn't compromise on comfort. That is why every starship is outfitted with premium gravity buffers, observation domes made of triple-reinforced diamond-glass, and personalized AI assistants to cater to your every request.
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {stats.map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: '800', color: 'var(--color-primary)' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <Link to="/destinations" className="btn btn-primary" style={{ width: '100%' }}>
            Book Your Seat Now 🎟️
          </Link>
        </div>
      </section>

      {/* Crew Section */}
      <section className="about-team-section">
        <h2 className="section-title">Meet the <span>Flight Crew</span></h2>
        <div className="team-grid">
          {crew.map((member, idx) => (
            <div key={idx} className="glass-card team-card">
              <div className="team-avatar">{member.avatar}</div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
