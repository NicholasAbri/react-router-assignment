import { Link } from "react-router-dom";

function About() {
  const stats = [
    { value: "12k+", label: "Happy Guests" },
    { value: "98%", label: "Repeat Visits" },
    { value: "26", label: "Curated Stays" },
    { value: "2018", label: "Founded" },
  ];

  const crew = [
    { name: "Maya Torres", role: "Founder & Host", avatar: "🌲" },
    { name: "Jonas Reed", role: "Local Guide", avatar: "🏕️" },
    { name: "Elena Brooks", role: "Guest Experience", avatar: "☕" },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Northshore Retreats</h1>
        <p className="hero-desc" style={{ margin: "0 auto 32px" }}>
          We believe every getaway should feel personal, easy, and a little
          unforgettable.
        </p>
      </section>

      <section className="about-intro-grid">
        <div className="glass-card" style={{ textAlign: "left" }}>
          <h2 style={{ marginBottom: "16px", color: "var(--text-bright)" }}>
            Our Story
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "16px" }}>
            What started as a small list of favorite weekend corners has grown
            into a carefully selected collection of cabins, cottages, and
            lakeside hideaways.
          </p>
          <p style={{ color: "var(--text-muted)" }}>
            We focus on the details that matter most: warm interiors, scenic
            surroundings, close access to nature, and an easy booking experience
            from the first click to the final checkout.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            className="glass-card"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {stats.map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "32px",
                    fontWeight: "800",
                    color: "var(--color-primary)",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    marginTop: "4px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/destinations"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            Reserve a Stay ✨
          </Link>
        </div>
      </section>

      <section className="about-team-section">
        <h2 className="section-title">
          Meet the <span>Retreat Team</span>
        </h2>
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
  );
}

export default About;
