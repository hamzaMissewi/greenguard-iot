import { Router } from 'express';
import AutomationRule from '../models/AutomationRule.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, async (req, res) => {
  const rules = await AutomationRule.find({ owner: req.user.id }).sort({ createdAt: -1 });
  res.json(rules);
});

router.post('/', protect, async (req, res) => {
  const rule = await AutomationRule.create({ ...req.body, owner: req.user.id });
  res.status(201).json(rule);
});

router.put('/:id', protect, async (req, res) => {
  const rule = await AutomationRule.findOneAndUpdate(
    { _id: req.params.id, owner: req.user.id },
    req.body,
    { new: true }
  );
  res.json(rule);
});

router.delete('/:id', protect, async (req, res) => {
  await AutomationRule.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  res.json({ message: 'Rule removed' });
});

router.post('/:id/toggle', protect, async (req, res) => {
  const rule = await AutomationRule.findOne({ _id: req.params.id, owner: req.user.id });
  if (!rule) return res.status(404).json({ message: 'Rule not found' });
  rule.active = !rule.active;
  await rule.save();
  res.json(rule);
});

export default router;
