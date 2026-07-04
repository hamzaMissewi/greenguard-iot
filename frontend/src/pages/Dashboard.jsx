import { useState, useEffect } from 'react';
import api from '../api/axios.js';

const SENSOR_ICONS = {
  temperature: '🌡️',
  humidity: '💧',
  soil_moisture: '🪴',
  light: '☀️',
  co2: '🌬️',
  ph: '🧪',
};

export default function Dashboard() {
  const [devices, setDevices] = useState([]);
  const [telemetry, setTelemetry] = useState([]);

  useEffect(() => {
    api.get('/devices').then(r => setDevices(r.data));
    api.get('/telemetry/latest').then(r => setTelemetry(r.data));
  }, []);

  const online = devices.filter(d => d.status === 'online').length;
  const latestReadings = telemetry.slice(0, 6);

  return (
    <div className="container">
      <h2 className="page-title">Greenhouse Dashboard</h2>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="card stat-card"><h3>{devices.length}</h3><p>Sensors</p></div>
        <div className="card stat-card"><h3 style={{ color: '#059669' }}>{online}</h3><p>Active</p></div>
        <div className="card stat-card"><h3>{devices.length - online}</h3><p>Offline</p></div>
        <div className="card stat-card"><h3>{telemetry.length}</h3><p>Readings</p></div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Sensors at a Glance</h3>
          {devices.slice(0, 5).map(d => (
            <div key={d._id} className="flex" style={{ justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <strong>{d.name}</strong>
                <p style={{ fontSize: 12, color: '#64748b' }}>{d.room} · {d.subType || d.type}</p>
              </div>
              <span className={d.status === 'online' ? 'device-online' : 'device-offline'}>{d.status}</span>
            </div>
          ))}
          {devices.length === 0 && <p style={{ color: '#94a3b8' }}>No sensors registered</p>}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Live Sensor Values</h3>
          {latestReadings.length > 0 ? latestReadings.map((t, i) => (
            <div key={i} className="flex" style={{ justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
              <span>{SENSOR_ICONS[t.sensor] || '📡'} {t.sensor.replace('_', ' ')}</span>
              <span><strong>{t.value}</strong> {t.unit}</span>
            </div>
          )) : <p style={{ color: '#94a3b8' }}>Waiting for sensor data...</p>}
        </div>
      </div>
    </div>
  );
}
