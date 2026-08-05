import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', padding: 20, backgroundColor: 'white', borderRadius: 8, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ color: '#008080', textAlign: 'center' }}>Admin Dashboard</h1>
      <h2 style={{ textAlign: 'center', fontSize: 18, fontWeight: 'normal', marginBottom: 30 }}>Login</h2>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: 10, margin: '8px 0', borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>
        <div>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: 10, margin: '8px 0', borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '12px', marginTop: 20, backgroundColor: '#008080', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 16 }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: 20, fontSize: 12, color: '#666', textAlign: 'center' }}>
        Demo: admin@directcruise.com / demo123
      </p>
    </div>
  );
}

export default Login;