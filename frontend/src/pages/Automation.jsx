import { useState, useEffect } from 'react';
import api from '../api/axios.js';

const TRIGGER_EXAMPLES = {
  telemetry: 'e.g. Soil moisture < 30%',
  schedule: 'e.g. Every day at 08:00',
  'device-status': 'e.g. Sensor goes offline',
};

const COMMAND_EXAMPLES = [
  'start_irrigation',
  'stop_irrigation',
  'open_vent',
  'close_vent',
  'turn_on_lights',
  'turn_off_lights',
  'start_fan',
  'stop_fan',
  'send_alert',
];

export default function Automation() {
  const [rules, setRules] = useState([]);
  const [form, setForm] = useState({
    name: '',
    triggerType: 'telemetry',
    actionType: 'device-command',
    command: '',
    conditionField: 'soil_moisture',
    conditionOperator: '<',
    conditionValue: 30,
  });

  useEffect(() => { api.get('/automation').then(r => setRules(r.data)); }, []);

  const createRule = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/automation', {
      name: form.name,
      trigger: {
        type: form.triggerType,
        conditions: [{ field: form.conditionField, operator: form.conditionOperator, value: Number(form.conditionValue) }],
      },
      action: { type: form.actionType, command: form.command, payload: {} },
    });
    setRules([data, ...rules]);
    setForm({ name: '', triggerType: 'telemetry', actionType: 'device-command', command: '', conditionField: 'soil_moisture', conditionOperator: '<', conditionValue: 30 });
  };

  const toggleRule = async (id) => {
    const { data } = await api.post(`/automation/${id}/toggle`);
    setRules(rules.map(r => r._id === id ? data : r));
  };

  const deleteRule = async (id) => {
    await api.delete(`/automation/${id}`);
    setRules(rules.filter(r => r._id !== id));
  };

  return (
    <div className="container">
      <h2 className="page-title">Growth Automation</h2>

      <form onSubmit={createRule} className="card" style={{ marginBottom: 24 }}>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input className="input" placeholder="Rule Name (e.g. Dry Soil Alert)" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />

          <select className="input" value={form.triggerType} onChange={e => setForm({ ...form, triggerType: e.target.value })}>
            <option value="telemetry">Sensor Condition</option>
            <option value="schedule">Time Schedule</option>
            <option value="device-status">Device Status Change</option>
          </select>

          {form.triggerType === 'telemetry' && (
            <>
              <select className="input" value={form.conditionField} onChange={e => setForm({ ...form, conditionField: e.target.value })}>
                <option value="soil_moisture">Soil Moisture</option>
                <option value="temperature">Temperature</option>
                <option value="humidity">Humidity</option>
                <option value="light">Light Intensity</option>
                <option value="co2">CO₂ Level</option>
                <option value="ph">pH Level</option>
              </select>

              <div className="flex">
                <select className="input" value={form.conditionOperator} onChange={e => setForm({ ...form, conditionOperator: e.target.value })} style={{ flex: 1 }}>
                  <option value="<">&lt; below</option>
                  <option value=">">&gt; above</option>
                  <option value="<=">&lt;= at or below</option>
                  <option value=">=">&gt;= at or above</option>
                  <option value="===">== equals</option>
                </select>
                <input className="input" type="number" value={form.conditionValue} onChange={e => setForm({ ...form, conditionValue: e.target.value })} style={{ flex: 1 }} />
              </div>
            </>
          )}

          <select className="input" value={form.actionType} onChange={e => setForm({ ...form, actionType: e.target.value })}>
            <option value="device-command">Device Command</option>
            <option value="notification">Alert / Notification</option>
            <option value="webhook">Webhook</option>
          </select>

          {form.actionType === 'device-command' && (
            <select className="input" value={form.command} onChange={e => setForm({ ...form, command: e.target.value })}>
              <option value="">Select action...</option>
              {COMMAND_EXAMPLES.map(c => (
                <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>
              ))}
            </select>
          )}
        </div>
        <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 8 }}>
          {TRIGGER_EXAMPLES[form.triggerType]}
        </p>
        <button className="btn btn-primary" type="submit" style={{ marginTop: 12, width: '100%' }}>Create Rule</button>
      </form>

      {rules.map(r => (
        <div key={r._id} className="card" style={{ marginBottom: 12 }}>
          <div className="flex" style={{ justifyContent: 'space-between' }}>
            <div>
              <div className="flex">
                <h3>{r.name}</h3>
                <span style={{
                  display: 'inline-block',
                  width: 8, height: 8,
                  borderRadius: '50%',
                  background: r.active ? '#059669' : '#ef4444',
                  marginLeft: 8,
                }} />
              </div>
              <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>
                When {r.trigger?.conditions?.[0]?.field?.replace('_', ' ') || r.trigger?.type} {r.trigger?.conditions?.[0]?.operator} {r.trigger?.conditions?.[0]?.value} → {r.action?.command?.replace(/_/g, ' ') || r.action?.type}
              </p>
            </div>
            <div className="flex">
              <button className={`btn ${r.active ? 'btn-secondary' : 'btn-primary'}`} style={{ fontSize: 12 }} onClick={() => toggleRule(r._id)}>
                {r.active ? 'Pause' : 'Activate'}
              </button>
              <button className="btn btn-secondary" style={{ fontSize: 12 }} onClick={() => deleteRule(r._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
      {rules.length === 0 && <p style={{ color: '#94a3b8', textAlign: 'center', padding: 40 }}>No automation rules yet. Automate your greenhouse!</p>}
    </div>
  );
}
