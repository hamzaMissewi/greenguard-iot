import { useState, useEffect } from 'react';
import api from '../api/axios.js';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Telemetry() {
  const [data, setData] = useState([]);
  const [selectedSensor, setSelectedSensor] = useState('temperature');

  useEffect(() => {
    api.get(`/telemetry?sensor=${selectedSensor}&limit=50`).then(r => {
      setData(r.data.reverse());
    });
  }, [selectedSensor]);

  const chartData = data.map(d => ({
    time: new Date(d.createdAt).toLocaleTimeString(),
    value: d.value,
  }));

  return (
    <div className="container">
      <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>Telemetry</h2>
        <select className="input" style={{ width: 200 }} value={selectedSensor} onChange={e => setSelectedSensor(e.target.value)}>
          <option value="temperature">Temperature</option>
          <option value="humidity">Humidity</option>
          <option value="soil_moisture">Soil Moisture</option>
          <option value="light">Light Intensity</option>
          <option value="co2">CO₂ Level</option>
          <option value="ph">pH Level</option>
        </select>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 16 }}>{selectedSensor.charAt(0).toUpperCase() + selectedSensor.slice(1)} Readings</h3>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" fontSize={11} />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#059669" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : <p style={{ color: '#94a3b8', textAlign: 'center', padding: 40 }}>No telemetry data yet. Connect a sensor device.</p>}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Recent Readings</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, fontWeight: 700, color: '#64748b', padding: '8px 0', borderBottom: '2px solid #e2e8f0' }}>
          <span>Time</span>
          <span>Value</span>
          <span>Unit</span>
        </div>
        {data.slice(-10).reverse().map((d, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, padding: '8px 0', borderBottom: '1px solid #e2e8f0', fontSize: 14 }}>
            <span>{new Date(d.createdAt).toLocaleString()}</span>
            <span><strong>{d.value}</strong></span>
            <span>{d.unit || '—'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
