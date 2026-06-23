import { Link } from 'react-router-dom'
import { destinations } from '../data/destinations'

function Destinations() {
  return (
    <div className="destinations-page">
      <div className="destinations-header">
        <h1>Interstellar Destinations</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Choose your trajectory. From weekend orbital getaways to month-long outer-rim scientific expeditions.
        </p>
      </div>

      <div className="destinations-grid">
        {destinations.map((dest) => (
          <div key={dest.id} className="glass-card destination-card">
            <div className="destination-img-container">
              <span className="destination-tag">{dest.type}</span>
              <img src={dest.image} alt={dest.name} className="destination-img" />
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
                <Link to={`/destinations/${dest.id}`} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  Explore 🛸
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Destinations
