import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-code">404</div>
      <h1 className="notfound-title">Lost in Space</h1>
      <p className="notfound-desc">
        The coordinates you entered do not match any known planetary body or orbital station. You might have slipped into a wormhole or navigated past the outer rim.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Home Vector ☄️
      </Link>
    </div>
  )
}

export default NotFound
