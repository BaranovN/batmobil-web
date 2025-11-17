const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { uploadFor } = require('../middleware/upload');
const path = require('path');

router.get('/', async (req, res) => {
  try {
    const list = await prisma.performance.findMany({ orderBy: { date: 'desc' }});
    res.json(list);
  } catch (err) {
    console.error('Error GET /api/performances', err);
    res.status(500).json({ error: 'internal' });
  }
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const item = await prisma.performance.findUnique({ where: { id }});
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error('Error GET /api/performances/:id', err);
    res.status(500).json({ error: 'internal' });
  }
});

router.post('/', uploadFor('performances').single('image'), async (req, res) => {
  const { title, date, place } = req.body;
  try {
    let image = null;
    if (req.file) {
      image = path.posix.join('/uploads', 'performances', req.file.filename);
    }
    const created = await prisma.performance.create({ data: { title, date: new Date(date), place, image }});
    res.status(201).json(created);
  } catch (err) {
    console.error('Error POST /api/performances', err);
    res.status(500).json({ error: 'internal' });
  }
});

module.exports = router;