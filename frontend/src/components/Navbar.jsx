import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <Link to="/products" className="navbar-brand">
        <div className="brand-icon">🛡️</div>
        SecureApp
      </Link>

      <div className="navbar-actions">
        <div className="navbar-user">
          <div className="avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <span className="user-name">{user?.username}</span>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleLogout} id="logout-btn">
          ⏏ Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
