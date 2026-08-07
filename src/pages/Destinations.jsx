import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";

function Destinations() {
  return (
    <div className="destinations-page">
      <div className="destinations-header">
        <h1>Featured Escapes</h1>
        <p style={{ color: "var(--text-muted)" }}>
          Pick a place that feels calm, scenic, and easy to settle into for a
          few days.
        </p>
      </div>

      <div className="destinations-grid">
        {destinations.map((dest) => (
          <div key={dest.id} className="glass-card destination-card">
            <div className="destination-img-container">
              <span className="destination-tag">{dest.type}</span>
              <img
                src={dest.image}
                alt={dest.name}
                className="destination-img"
              />
            </div>

            <div className="destination-info">
              <div className="destination-meta">
                <span>⏱️ {dest.duration}</span>
                <span>📍 {dest.distance}</span>
              </div>
              <h2 className="destination-name">{dest.name}</h2>
              <p className="destination-desc">{dest.shortDesc}</p>

              <div className="destination-footer">
                <div className="destination-price">
                  <span className="label">Fare Starts at</span>
                  <span className="value">{dest.price}</span>
                </div>
                <Link
                  to={`/destinations/${dest.id}`}
                  className="btn btn-primary"
                  style={{ padding: "8px 16px", fontSize: "14px" }}
                >
                  Explore 🛸
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Destinations;
