import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">🌿 NORTHSHORE RETREATS</div>
        <p>Curating calm stays, fresh air, and slow mornings since 2018.</p>
        <ul className="footer-links">
          <li>
            <Link to="/" className="footer-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/destinations" className="footer-link">
              Stays
            </Link>
          </li>
          <li>
            <Link to="/about" className="footer-link">
              About Us
            </Link>
          </li>
        </ul>
        <p
          style={{
            marginTop: "16px",
            fontSize: "12px",
            color: "var(--text-muted)",
          }}
        >
          © {new Date().getFullYear()} Northshore Retreats. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
