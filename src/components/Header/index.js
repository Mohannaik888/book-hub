import {Link, NavLink, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiLogOut, FiMenu, FiX} from 'react-icons/fi'
import {useState} from 'react'
import './index.css'

const LOGO_URL = '/images/book-hub-logo.svg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const onLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <img className="header-logo" src={LOGO_URL} alt="website logo" />
        </Link>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen(current => !current)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav className={`header-nav ${isMenuOpen ? 'show-nav' : ''}`}>
          <NavLink
            to="/"
            className={({isActive}) => (isActive ? 'nav-link active-nav-link' : 'nav-link')}
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/shelf"
            className={({isActive}) => (isActive ? 'nav-link active-nav-link' : 'nav-link')}
            onClick={closeMenu}
          >
            Bookshelves
          </NavLink>
          <button className="logout-button" type="button" onClick={onLogout}>
            <FiLogOut aria-hidden="true" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
