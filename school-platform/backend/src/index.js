const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'School Platform Backend Running! (Prisma lazy-loaded)' });
});

// Routes
app.use('/api/announcements', require('./routes/announcements'));

// Health check (Prisma optional)
app.get('/api/health', async (req, res) => {
  try {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    await prisma.$connect();
    await prisma.$disconnect();
    res.json({ status: 'OK', db: 'connected' });
  } catch (e) {
    res.status(500).json({ status: 'Warn', db: e.message.includes('no such table') ? 'schema pending' : 'error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

