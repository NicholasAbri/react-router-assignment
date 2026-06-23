import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">☄️ AETHER VOYAGE</div>
        <p>Providing safe and luxury interplanetary transit since 2142.</p>
        <ul className="footer-links">
          <li>
            <Link to="/" className="footer-link">Home</Link>
          </li>
          <li>
            <Link to="/destinations" className="footer-link">Voyages</Link>
          </li>
          <li>
            <Link to="/about" className="footer-link">About Us</Link>
          </li>
        </ul>
        <p style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Aether Voyage Corp. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
