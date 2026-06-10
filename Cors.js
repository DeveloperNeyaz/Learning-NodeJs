import express from "express";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5500",
  }),
);

app.get("/user", (req, res) => {
  const users = ["Neyaz", "Ekram", "Shami"];
  res.json(users);
});

app.listen(5000, () => {
  console.log("Cors Server is Running Port 5000");
});
