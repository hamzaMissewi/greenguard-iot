import mongoose from 'mongoose';

const ruleSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  active: { type: Boolean, default: true },
  trigger: {
    type: { type: String, enum: ['telemetry', 'schedule', 'device-status'], required: true },
    conditions: [{ field: String, operator: String, value: mongoose.Schema.Types.Mixed }],
    cron: String,
  },
  action: {
    type: { type: String, enum: ['device-command', 'notification', 'webhook'], required: true },
    target: { type: mongoose.Schema.Types.ObjectId, ref: 'Device' },
    command: String,
    payload: mongoose.Schema.Types.Mixed,
  },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export default mongoose.model('AutomationRule', ruleSchema);
