const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
  if (!message) return res.status(400).json({ error: 'message required' });
  try {
    const created = await prisma.contactMessage.create({ data: { name, email, message }});
    // later: send notifications, etc.
    res.status(201).json({ ok: true, id: created.id });
  } catch (err) {
    console.error('Error POST /api/contact', err);
    res.status(500).json({ error: 'internal' });
  }
});

module.exports = router;