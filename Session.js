import express from "express";
const app = express();

import session from "express-session";
import MongoStore from "connect-mongo";

app.use(
  session({
    secret: "secretPassword123",
    resave: false,
    saveUnintialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://localhost:27017/SessionDB",
      collectionName: "MySession",
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  }),
);

app.get("/", (req, res) => {
  if (req.session.userName) {
    res.send(`<h1>Username from session is : ${req.session.userName} </h1>`);
  } else {
    res.send(`<h1>No username found in session</h1>`);
  }
});

app.get("/set-username", (req, res) => {
  req.session.userName = "Md Neyaz";
  res.send(`<h1>Username has been send in session</h1>`);
});

app.get("/get-user", (req, res) => {
  if (req.session.userName) {
    res.send(`<h1>Username from session is : ${req.session.userName} </h1>`);
  } else {
    res.send(`<h1>No username found in session</h1>`);
  }
});

app.get("/destroy", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).send("Failed to destroy session");
    } else {
      res.send("<h1>Session destroy successfully.</h1>");
    }
  });
});
//Server
app.listen(3000, () => {
  console.log("Session Serve Connected");
});
