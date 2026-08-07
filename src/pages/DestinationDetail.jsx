import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { destinations } from "../data/destinations";
import NotFound from "./NotFound";

function DestinationDetail() {
  const { id } = useParams();
  const [isBooked, setIsBooked] = useState(false);
  const [ticketNum, setTicketNum] = useState("");

  // Find the matching destination
  const destination = destinations.find((d) => d.id === id);

  // Handle invalid destination dynamic route parameter by showing 404
  if (!destination) {
    return <NotFound />;
  }

  const handleBook = () => {
    // Generate a random ticket code
    const randomTicket = "TKT-" + Math.floor(100000 + Math.random() * 900000);
    setTicketNum(randomTicket);
    setIsBooked(true);
  };

  return (
    <div className="detail-page">
      <Link
        to="/destinations"
        style={{
          display: "inline-flex",
          alignItems: "center",
          marginBottom: "24px",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        ← Back to Stays
      </Link>

      <div className="detail-layout">
        {/* Left Side: Images & Info */}
        <div className="detail-gallery">
          <img
            src={destination.image}
            alt={destination.name}
            className="detail-main-img"
          />

          <div className="glass-card" style={{ textAlign: "left" }}>
            <h3
              style={{
                fontSize: "20px",
                color: "var(--text-bright)",
                marginBottom: "12px",
              }}
            >
              Flight Log & Details
            </h3>
            <p style={{ color: "var(--text-muted)" }}>{destination.desc}</p>
          </div>
        </div>

        {/* Right Side: Booking Panel */}
        <div
          className="glass-card detail-booking-card"
          style={{ textAlign: "left" }}
        >
          <div>
            <span className="detail-badge">{destination.type}</span>
            <h1 className="detail-name" style={{ marginTop: "12px" }}>
              {destination.name}
            </h1>
          </div>

          <div className="detail-stats">
            <div className="stat-item">
              <div className="stat-val">{destination.gravity}</div>
              <div className="stat-lbl">Gravity</div>
            </div>
            <div className="stat-item">
              <div className="stat-val">{destination.duration}</div>
              <div className="stat-lbl">Duration</div>
            </div>
            <div
              className="stat-item"
              style={{ gridColumn: "span 3 / span 3" }}
            >
              <div
                className="stat-val"
                style={{ fontSize: "14px", color: "var(--text-main)" }}
              >
                {destination.temperature}
              </div>
              <div className="stat-lbl">Atmospheric Temperature</div>
            </div>
          </div>

          <div className="detail-price-box">
            <span className="lbl">Total Fare</span>
            <span className="val">{destination.price}</span>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: "100%", padding: "16px" }}
            onClick={handleBook}
          >
            Reserve This Stay ✨
          </button>
        </div>
      </div>

      {/* Booking Simulator Success Modal */}
      {isBooked && (
        <div className="modal-overlay" onClick={() => setIsBooked(false)}>
          <div
            className="glass-card modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-icon">🛸</div>
            <h2 className="modal-title">Stay Reserved!</h2>
            <p className="modal-text">
              Your request for <strong>{destination.name}</strong> has been
              logged and a host will follow up shortly.
            </p>

            <div
              style={{
                background: "rgba(0,242,254,0.05)",
                border: "1px dashed var(--color-primary)",
                borderRadius: "12px",
                padding: "16px",
                margin: "8px 0",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  TICKET ID
                </span>
                <span
                  style={{ fontWeight: "700", color: "var(--color-primary)" }}
                >
                  {ticketNum}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  BOARDING GROUP
                </span>
                <span style={{ fontWeight: "600" }}>Alpha-9</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  LAUNCH WINDOW
                </span>
                <span style={{ fontWeight: "600" }}>24 Hours Prior</span>
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: "100%", padding: "12px" }}
              onClick={() => setIsBooked(false)}
            >
              Close & Get Ready
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DestinationDetail;
