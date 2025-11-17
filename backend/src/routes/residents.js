const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { uploadFor } = require('../middleware/upload');
const path = require('path');

router.get('/', async (req, res) => {
  try {
    const list = await prisma.resident.findMany({ orderBy: { createdAt: 'desc' }});
    res.json(list);
  } catch (err) {
    console.error('Error GET /api/residents', err);
    res.status(500).json({ error: 'internal' });
  }
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const item = await prisma.resident.findUnique({ where: { id }});
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error('Error GET /api/residents/:id', err);
    res.status(500).json({ error: 'internal' });
  }
});

// create resident (with optional photo)
router.post('/', uploadFor('residents').single('photo'), async (req, res) => {
  const { name } = req.body;
  try {
    let photo = null;
    if (req.file) {
      photo = path.posix.join('/uploads', 'residents', req.file.filename);
    }
    const created = await prisma.resident.create({ data: { name, photo }});
    res.status(201).json(created);
  } catch (err) {
    console.error('Error POST /api/residents', err);
    res.status(500).json({ error: 'internal' });
  }
});

module.exports = router;