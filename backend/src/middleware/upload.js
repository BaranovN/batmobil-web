const multer = require('multer');
const path = require('path');
const fs = require('fs');

function storageFor(type = 'misc') {
  const dest = path.join(process.cwd(), 'uploads', type);
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, dest),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = `${Date.now()}-${Math.round(Math.random()*1e9)}${ext}`;
      cb(null, name);
    }
  });
}

module.exports = {
  uploadFor: (type) => require('multer')({ storage: storageFor(type), limits: { fileSize: 5*1024*1024 } })
};