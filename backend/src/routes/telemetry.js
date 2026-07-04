import { Router } from 'express';
import Telemetry from '../models/Telemetry.js';
import Device from '../models/Device.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, async (req, res) => {
  const { deviceId, sensor, limit = 100 } = req.query;
  const filter = {};
  if (deviceId) filter.device = deviceId;
  if (sensor) filter.sensor = sensor;
  const data = await Telemetry.find(filter).sort({ createdAt: -1 }).limit(Number(limit));
  res.json(data);
});

router.post('/', async (req, res) => {
  const { token, sensor, value, unit } = req.body;
  const device = await Device.findOne({ token });
  if (!device) return res.status(401).json({ message: 'Invalid device token' });
  device.status = 'online';
  device.lastSeen = new Date();
  await device.save();
  const telemetry = await Telemetry.create({ device: device._id, sensor, value, unit });
  res.status(201).json(telemetry);
});

router.get('/latest', protect, async (req, res) => {
  const devices = await Device.find({ owner: req.user.id });
  const ids = devices.map(d => d._id);
  const latest = await Telemetry.aggregate([
    { $match: { device: { $in: ids } } },
    { $sort: { createdAt: -1 } },
    { $group: { _id: { device: '$device', sensor: '$sensor' }, value: { $first: '$value' }, unit: { $first: '$unit' }, createdAt: { $first: '$createdAt' } } },
  ]);
  res.json(latest);
});

export default router;
