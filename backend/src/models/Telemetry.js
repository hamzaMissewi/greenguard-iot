import mongoose from 'mongoose';

const telemetrySchema = new mongoose.Schema({
  device:    { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },
  sensor:    { type: String, required: true },
  value:     { type: Number, required: true },
  unit:      { type: String, default: '' },
}, { timestamps: true });

telemetrySchema.index({ device: 1, createdAt: -1 });

export default mongoose.model('Telemetry', telemetrySchema);
