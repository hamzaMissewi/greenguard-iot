import { useState, useEffect } from 'react';
import api from '../api/axios.js';

const TYPES = ['sensor', 'actuator', 'hub'];
const ZONES = ['Seedling Zone', 'Grow Zone', 'Flowering Zone', 'Propagation Bench', 'Nutrient Mixing', 'Outdoor Plot', 'Storage'];
const SUBTYPES = ['temperature', 'humidity', 'soil_moisture', 'light', 'co2', 'ph', 'water_flow', 'wind_speed'];

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [form, setForm] = useState({ name: '', type: 'sensor', room: 'Grow Zone', subType: '' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { api.get('/devices').then(r => setDevices(r.data)); }, []);

  const addDevice = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/devices', form);
    setDevices([data, ...devices]);
    setForm({ name: '', type: 'sensor', room: 'Living Room', subType: '' });
    setShowForm(false);
  };

  const removeDevice = async (id) => {
    await api.delete(`/devices/${id}`);
    setDevices(devices.filter(d => d._id !== id));
  };

  return (
    <div className="container">
      <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>Devices</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : '+ Add Device'}</button>
      </div>

      {showForm && (
        <form onSubmit={addDevice} className="card" style={{ marginBottom: 20 }}>
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr auto', gap: 12 }}>
            <input className="input" placeholder="Device Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="input" value={form.room} onChange={e => setForm({ ...form, room: e.target.value })}>
              {ZONES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <button className="btn btn-primary" type="submit">Add</button>
          </div>
          <div style={{ marginTop: 12 }}>
            <select className="input" value={form.subType} onChange={e => setForm({ ...form, subType: e.target.value })}>
              <option value="">Select sensor type...</option>
              {SUBTYPES.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
            </select>
          </div>
        </form>
      )}

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {devices.map(d => (
          <div key={d._id} className="card">
            <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
              <h3>{d.name}</h3>
              <span className={d.status === 'online' ? 'device-online' : 'device-offline'}>{d.status}</span>
            </div>
            <p style={{ color: '#64748b', fontSize: 14 }}>{d.type} · {d.room}</p>
            {d.subType && <p style={{ color: '#64748b', fontSize: 13 }}>{d.subType}</p>}
            <div className="flex" style={{ marginTop: 12 }}>
              <span style={{ fontSize: 12, color: '#94a3b8' }}>Token: {d.token?.slice(0, 8)}...</span>
              <button className="btn btn-secondary" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={() => removeDevice(d._id)}>Remove</button>
            </div>
          </div>
        ))}
        {devices.length === 0 && <p style={{ color: '#94a3b8', gridColumn: '1/-1', textAlign: 'center', padding: 40 }}>No devices yet. Add your first device!</p>}
      </div>
    </div>
  );
}
