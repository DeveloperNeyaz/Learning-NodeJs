import express from "express";
const app = express();

import session from "express-session";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { Authentication } from "./models/authentication.model.js";

//Database Connection
mongoose.connect("mongodb://127.0.0.1/AuthenticationDB").then(() => {
  console.log("Authentication Database connected");
});

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("view engine", "ejs");
app.use(
  session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false,
  }),
);
const chckLogin = (req, res, next) => {
  if (req.session.userrr) {
    next();
  } else {
    res.redirect("/login-page");
  }
};

//Routes
app.get("/", chckLogin, (req, res) => {
  res.send(`<h1>Home Page</h1> <p>Hello, ${req.session.userrr}</p>
    <a href="/logout">Logout</a>`);
});

app.get("/profile", chckLogin, (req, res) => {
  res.send(`<h1>This is profile page</h1> <a href="/logout">Logout</a>`);
});

app.get("/register-page", (req, res) => {
  res.render("Authentication/register-page", { error: 0 });
});

app.get("/login-page", (req, res) => {
  if (req.session.userrr) {
    res.redirect("/");
  } else {
    res.render("Authentication/login-page", { errorLog: null });
  }
});

//Controller
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hasePassword = await bcrypt.hash(password, 10);
  // res.send({ username, password: hasePassword });
  await Authentication.create({ username, password: hasePassword });
  res.redirect("/login-page");
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user1 = await Authentication.findOne({ username });
  if (!user1)
    return res.render("Authentication/login-page", {
      errorLog: "User Not found",
    });

  const isMatch = await bcrypt.compare(password, user1.password);
  if (!isMatch)
    return res.render("Authentication/login-page", {
      errorLog: "Password not match",
    });

  //session
  req.session.userrr = username;
  res.redirect("/");
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login-page");
  });
});

//Server
app.listen(3000, () => {
  console.log("Authentication Server Connected");
});
