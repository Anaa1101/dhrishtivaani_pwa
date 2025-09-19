import { NavLink, Link, useLocation } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  const location = useLocation()

  // Derive a smart "Continue" route from localStorage fallback to subjects
  const continueHref = (typeof window !== 'undefined' && localStorage.getItem('lastChapterRoute')) || '/subjects'

  const isReader = location.pathname.startsWith('/reader')
  const isChapters = location.pathname.startsWith('/chapters')

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="brand">
        <Link to="/" className="brand-link" aria-label="Go to Home">
          <span className="brand-text">Drishti‑Vani</span>
        </Link>
      </div>
      <div className="links">
        {(isReader || isChapters) && (
          <NavLink to="/subjects" className={({ isActive }) => isActive ? 'link active' : 'link'} aria-label="Back to Subjects">Back</NavLink>
        )}
        <NavLink to="/" end className={({ isActive }) => isActive ? 'link active' : 'link'} aria-label="Home">Home</NavLink>
        <NavLink to="/subjects" className={({ isActive }) => isActive ? 'link active' : 'link'} aria-label="Subjects">Subjects</NavLink>
        <NavLink to={continueHref} className={({ isActive }) => isActive ? 'link active' : 'link'} aria-label="Continue">Continue</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
