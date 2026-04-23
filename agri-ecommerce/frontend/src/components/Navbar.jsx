import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: '#2e7d32',
      padding: '15px 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1000
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          color: 'white',
          textDecoration: 'none',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          🌾 AgriMart
        </Link>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={navLinkStyle}>Home</Link>
          <Link to="/products" style={navLinkStyle}>Products</Link>
          <Link to="/cart" style={navLinkStyle}>
            🛒 Cart
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/orders" style={navLinkStyle}>Orders</Link>
              <span style={{ color: 'white' }}>Hi, {user?.name}</span>
              <button onClick={logout} style={btnStyle}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={navLinkStyle}>Login</Link>
              <Link to="/register" style={btnStyle}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '16px'
};

const btnStyle = {
  padding: '8px 16px',
  backgroundColor: 'white',
  color: '#2e7d32',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold'
};

export default Navbar;
