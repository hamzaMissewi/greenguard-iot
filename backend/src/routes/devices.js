import { Router } from 'express';
import Device from '../models/Device.js';
import { protect } from '../middleware/auth.js';
import crypto from 'crypto';

const router = Router();

router.get('/', protect, async (req, res) => {
  const devices = await Device.find({ owner: req.user.id }).sort({ createdAt: -1 });
  res.json(devices);
});

router.post('/', protect, async (req, res) => {
  const token = crypto.randomBytes(16).toString('hex');
  const device = await Device.create({ ...req.body, token, owner: req.user.id });
  res.status(201).json(device);
});

router.put('/:id', protect, async (req, res) => {
  const device = await Device.findOneAndUpdate(
    { _id: req.params.id, owner: req.user.id },
    req.body,
    { new: true }
  );
  res.json(device);
});

router.delete('/:id', protect, async (req, res) => {
  await Device.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  res.json({ message: 'Device removed' });
});

router.post('/:id/command', protect, async (req, res) => {
  const device = await Device.findOne({ _id: req.params.id, owner: req.user.id });
  if (!device) return res.status(404).json({ message: 'Device not found' });
  device.config.set(req.body.command, req.body.value);
  await device.save();
  res.json({ message: 'Command sent', device });
});

export default router;
