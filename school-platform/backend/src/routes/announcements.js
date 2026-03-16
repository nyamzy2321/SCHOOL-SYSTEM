const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// GET all announcements
router.get('/', async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({
      orderBy: { date: 'desc' },
      take: 10
    });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new announcement (admin only)
router.post('/', async (req, res) => {
  try {
    const { title, message } = req.body;
    const announcement = await prisma.announcement.create({
      data: { title, message }
    });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
