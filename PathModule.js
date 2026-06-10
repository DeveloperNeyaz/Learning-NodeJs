const express = require("express");
const app = express();

const path = require("path");

app.use(express.static(path.join(__dirname, "Public")));

app.get("/", (req, res) => {
  const filePath = "/users/neyaz/docs/report.pdf";

  console.log("BaseName :- " + path.basename(filePath));
  console.log("DirName :- " + path.dirname(filePath));
  console.log("ExtName :- " + path.extname(filePath));

  const parsed = path.parse(filePath);
  console.log(parsed);
});

//Create Path
app.get("/create-path", (req, res) => {
  //   const fullPath = path.join(__dirname, "Public", "images", "avtar.jpg");

  //   console.log("Create Path :- " + fullPath);

  const absoutePath = path.resolve("Public", "image.jpg");
  console.log(absoutePath);
});

//Server
app.listen(3000, () => {
  console.log("Path Module Server Connected To Port 3k");
});
