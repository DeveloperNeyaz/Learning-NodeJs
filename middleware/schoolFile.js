import multer from "multer";
import path from "path";

const storage1 = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    const newFileName = Date.now() + path.extname(file.originalname);
    cb(null, newFileName);
  },
});

//File Validation
//file.mimetype.startsWith("image/")
const fileFilter1 = (req, file, cb) => {
  if (file.fieldname === "marksheet") {
    if (file.mimetype == "image/jpeg" || file.mimetype == "image/png") {
      cb(null, true);
    } else {
      cb(new Error("Only Images are allowed"), false);
    }
  } else if (file.fieldname === "aadharCard") {
    if (file.mimetype == "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF are allowed"), false);
    }
  } else {
    cb(new Error("Unknow Field"), false);
  }
};

export const upload = multer({
  storage: storage1,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
  fileFilter: fileFilter1,
});
