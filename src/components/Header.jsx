import { Link, NavLink, useNavigate } from 'react-router'
import useCart from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { recentKey } from '../hooks/useRecentlyViewed.js'

function Header() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    localStorage.removeItem(recentKey(user.uid)) // personal feature (digit 9): Log out clears Recently viewed
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        CampusEats
      </Link>
      <nav className="nav">
        <NavLink to="/" end>
          Vendors
        </NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
