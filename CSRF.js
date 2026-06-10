import express from "express";
const app = express();

import cookieParser from "cookie-parser";
import csurf from "@sailshq/csurf";

app.use(cookieParser());
const csrfProtection = csurf({ cookie: true });

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("view engine", "ejs");

//Start
app.get("/myform", csrfProtection, (req, res) => {
  res.render("CSRF", { csrfToken: req.csrfToken() });
});

app.post("/submit", csrfProtection, (req, res) => {
  res.send(req.body);
});

//Server
app.listen(3000, () => {
  console.log("CSRF Server Connected to port 3000");
});
