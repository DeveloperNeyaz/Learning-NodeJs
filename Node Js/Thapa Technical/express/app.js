import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello World!</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h1>This Is About Page!</h1>");
});

app.get("/add", (req, res) => {
  return res.send("<h1>Addmission Page!</h1>");
});

//Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server Connected to ${PORT}`);
});
