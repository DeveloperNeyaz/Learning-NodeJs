import express from "express";
const app = express();

app.use((req, res, next) => {
  console.log("Router-Level Middleware");
  next();
});

export const myMiddleware = (req, res, next) => {
  const d = new Date();
  console.log(`Date : ${d.getHours()} hours ${d.getMinutes()} minutes`);
  next();
};

export const myMiddleware1 = (req, res, next) => {
  console.log("This Is Second Middleware");
};

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something Break");
});

export const FileErro = app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res
      .status(400)
      .send(`Multer error : ${error.message} : ${error.code}`);
  } else if (error) {
    return res.status(`Something went wrong: ${error.message}`);
  }
  next();
});
