import multer from 'multer';
import path from 'path';

// 1. Set where to store the files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/'); // Ensure this folder exists!
  },
  filename: (req, file, cb) => {
    // Save as: timestamp-originalname (e.g., 170394000-logo.png)
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

// 2. Filter file types (Images and Videos)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|mp4|webm|ogg/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only images (jpeg, jpg, png, webp) and videos (mp4, webm, ogg) are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 80 * 1024 * 1024 } // Limit 80MB
});

export default upload;
