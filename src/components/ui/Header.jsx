import { motion as Motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Header.css'

const headerInitial = { opacity: 0, y: -8 }
const headerAnimate = { opacity: 1, y: 0 }
const headerTransition = { duration: 0.45, ease: 'easeOut' }

function Header() {
  return (
    <Motion.header
      className="site-header"
      initial={headerInitial}
      animate={headerAnimate}
      transition={headerTransition}
    >
      <Link className="site-brand" to="/">Yash Kathe</Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-nav-contact" to="/contact" aria-label="Contact">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </Link>
        <Link to="/trips">Trips</Link>
        <Link to="/gallery">Gallery</Link>
      </nav>
    </Motion.header>
  )
}

export default Header