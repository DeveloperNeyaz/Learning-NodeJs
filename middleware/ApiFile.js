import multer from "multer";
import path from "path";

const store = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

//FIle Filter
const ApiFileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Only image are allowed"), false);
  }
};

//Export
export const ApiFileUpload = multer({
  storage: store,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
  fileFilter: ApiFileFilter,
});
