const http = require("http");
const { url } = require("inspector");

http
  .createServer((req, res) => {
    console.log(req, url, Headers);

    if (req.url == "/") {
      res.write("<h1>Home Page </h1>");
    } else if (req.url == "/login") {
      res.write("<h1>Login Page</h1>");
    } else {
      res.write("Other Page");
    }

    res.end();
  })
  .listen(4800, () => {
    console.log("Port connect to 4800");
  });
