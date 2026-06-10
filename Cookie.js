import express from "express";
const app = express();

import cookiePaeser from "cookie-parser";
app.use(cookiePaeser("mySecretKey123"));

//Start
app.get("/", (req, res) => {
  const home = "Home Page";
  const userName1 = req.signedCookies.userName;
  if (!userName1) {
    res.send(`No Cookie Found`);
  } else {
    res.send(` ${home} Cookie Found : ${userName1}`);
  }
});

//Create Cokkie
app.get("/set-cookie", (req, res) => {
  (res.cookie("userName", "Md Neyazz", {
    maxAge: 900000, //15 minutes
    httpOnly: true, //The cookie only accessible by the web server
    signed: true,
  }),
    res.send("Cookie has been set"));
});

//Get Cookie(access cookie)

app.get("/get-cookie", (req, res) => {
  //   const userName1 = req.cookies.userName;
  const userName1 = req.signedCookies.userName;
  if (!userName1) {
    res.send("No Cookie Found");
  } else {
    res.send(`Cookie Found : ${userName1}`);
  }
});

app.get("/delete-cookie", (req, res) => {
  res.clearCookie(`userName`);
  res.send("Cookie has been deleted");
});

//Server
app.listen(3000, () => {
  console.log("Cookie Server Connected to port 3k");
});
