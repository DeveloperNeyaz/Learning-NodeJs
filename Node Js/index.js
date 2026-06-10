const express = require("express");

const app = express();

app.listen(3000, () => {
  console.log("Successfully Connected on Port 3000");
});

app.set('view engine', 'ejs'); //For render we have add on top

