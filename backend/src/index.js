const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const PORT = process.env.PORT || 4000;
const UPLOAD_DIR = path.resolve(process.cwd(), process.env.UPLOAD_DIR || './uploads');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static uploads
app.use('/uploads', express.static(UPLOAD_DIR));

// Routers (require if present)
try {
  const residentsRouter = require('./routes/residents');
  app.use('/api/residents', residentsRouter);
  console.log('Mounted /api/residents');
} catch (e) {
  console.warn('residents router not found, skipping (/api/residents)');
}

try {
  const performancesRouter = require('./routes/performances');
  app.use('/api/performances', performancesRouter);
  console.log('Mounted /api/performances');
} catch (e) {
  console.warn('performances router not found, skipping (/api/performances)');
}

try {
  const contactRouter = require('./routes/contact');
  app.use('/api/contact', contactRouter);
  console.log('Mounted /api/contact');
} catch (e) {
  console.warn('contact router not found, skipping (/api/contact)');
}

// health
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/', (req, res) => res.send('Batmobil backend'));

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Serving uploads from: ${UPLOAD_DIR}`);
});