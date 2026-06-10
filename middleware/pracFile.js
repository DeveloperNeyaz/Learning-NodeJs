import multer from "multer";

const store = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + " - " + file.originalname);
  },
});

//file validation
export const fileValidtion = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Only Images are allowed"), false);
  }
};

//Export
export const Pracupload = multer({
  storage: store,
  limits: {
    filesize: 1024 * 1024 * 5,
  },
  fileValidtion1: fileValidtion,
});
