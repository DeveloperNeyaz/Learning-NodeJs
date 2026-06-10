import multer from "multer";

const storagee1 = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

//File Validation
const fileFilter1 = (req, file, cb) => {
  if (file.mimetype.startsWith("image/jpeg")) {
    cb(null, true);
  } else {
    cb(new Error("Only Images alre allowed"), false);
  }
};

export const upload1 = multer({
  storage: storagee1,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
  fileFilter2: fileFilter1,
});
