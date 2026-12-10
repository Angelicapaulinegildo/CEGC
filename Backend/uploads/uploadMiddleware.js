import multer from 'multer';
import path from 'path';

// Setup kung saan at paano i-save ang image
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // I-save sa uploads folder
  },
  filename(req, file, cb) {
    // Gawing unique ang pangalan (halimbawa: 1712345678-image.jpg)
    cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`);
  }
});

const upload = multer({ storage });
export default upload;