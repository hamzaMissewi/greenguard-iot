import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await register(form.name, form.email, form.password); } catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
  };

  return (
    <div className="container" style={{ maxWidth: 400, marginTop: 80 }}>
      <div className="card">
        <h2 style={{ marginBottom: 20 }}>Set Up Your Greenhouse</h2>
        {error && <p style={{ color: '#ef4444', marginBottom: 12 }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input className="input" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={{ marginBottom: 12 }} />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required style={{ marginBottom: 12 }} />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required style={{ marginBottom: 16 }} />
          <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Create Home</button>
        </form>
        <p style={{ marginTop: 16, textAlign: 'center' }}>Already have a farm? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
}
