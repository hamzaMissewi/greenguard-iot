import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await login(email, password); } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
  };

  return (
    <div className="container" style={{ maxWidth: 400, marginTop: 80 }}>
      <div className="card">
        <h2 style={{ marginBottom: 20 }}>GreenGuard Sign In</h2>
        {error && <p style={{ color: '#ef4444', marginBottom: 12 }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ marginBottom: 12 }} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ marginBottom: 16 }} />
          <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Sign In</button>
        </form>
        <p style={{ marginTop: 16, textAlign: 'center' }}>New farm? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
