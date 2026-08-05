import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout({ children }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: 250, backgroundColor: '#008080', color: 'white', padding: '20px 0' }}>
        <h2 style={{ padding: '0 20px', marginBottom: 30 }}>Direct Cruise Admin</h2>
        <nav>
          <Link to="/" style={{ display: 'block', padding: '12px 20px', color: 'white', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            Dashboard
          </Link>
          <Link to="/users" style={{ display: 'block', padding: '12px 20px', color: 'white', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            Users
          </Link>
          <Link to="/bookings" style={{ display: 'block', padding: '12px 20px', color: 'white', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            Bookings
          </Link>
          <Link to="/cruises" style={{ display: 'block', padding: '12px 20px', color: 'white', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            Cruises
          </Link>
        </nav>
      </div>

      <div style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
        <div style={{ backgroundColor: 'white', padding: '15px 30px', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Welcome, {admin?.fullName}</span>
          <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
            Logout
          </button>
        </div>
        <div style={{ padding: 30 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;