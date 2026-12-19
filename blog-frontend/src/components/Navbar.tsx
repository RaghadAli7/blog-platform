import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          Blog Platform
        </Link>

        <nav className="navbar__links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/privacy">Privacy</NavLink>

          {user ? (
            <>
              <NavLink to="/admin">Dashboard</NavLink>
              {user.is_admin && (
      <NavLink to="/admin/comments">Comments</NavLink>
    )}
              <button className="btn btn--ghost" onClick={logout}>
                Logout ({user.name})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}