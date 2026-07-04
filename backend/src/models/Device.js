import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  type:      { type: String, enum: ['sensor', 'actuator', 'hub'], required: true },
  subType:   { type: String, default: '' },
  room:      { type: String, default: '' },
  status:    { type: String, enum: ['online', 'offline', 'error'], default: 'offline' },
  token:     { type: String, unique: true },
  owner:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  config:    { type: Map, of: mongoose.Schema.Types.Mixed, default: {} },
  lastSeen:  Date,
}, { timestamps: true });

export default mongoose.model('Device', deviceSchema);
