import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import http from 'http';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] } });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/iot')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

io.on('connection', (socket) => {
  console.log('Device connected:', socket.id);
  socket.on('telemetry', (data) => {
    io.emit('device-telemetry', data);
  });
  socket.on('disconnect', () => console.log('Device disconnected:', socket.id));
});

import authRoutes from './routes/auth.js';
import deviceRoutes from './routes/devices.js';
import telemetryRoutes from './routes/telemetry.js';
import automationRoutes from './routes/automation.js';

app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/telemetry', telemetryRoutes);
app.use('/api/automation', automationRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5002;
server.listen(PORT, () => console.log(`IoT API on port ${PORT}`));
