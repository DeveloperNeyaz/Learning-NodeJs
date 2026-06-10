import multer from "multer";
import path from "path";

const store = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "FileUploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const FrontEndFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/jpeg")) {
    cb(null, true);
  } else {
    cb(new Error("Only Images are allowed"), false);
  }
};

//Export
export const FileUpload = multer({
  storage: store,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
  fileFilter: FrontEndFilter,
});
